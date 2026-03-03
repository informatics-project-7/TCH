from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import pandas as pd
import os
from datetime import datetime
import traceback

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Модель данных
class TeamRegistration(BaseModel):
    teamName: str
    caseId: str
    captain: str
    members: List[str]

# Настройки
MAX_TEAMS_PER_CASE = 4
FILE_NAME = "submissions.xlsx"

def get_excel_path():
    """Получить абсолютный путь к файлу Excel"""
    # Сохраняем файл в папке backend, а не backend/app
    backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    file_path = os.path.join(backend_dir, FILE_NAME)
    print(f"📁 Путь к Excel: {file_path}")
    return file_path

def get_case_registration_count(case_id: str) -> int:
    """Получить количество зарегистрированных команд на кейс"""
    file_path = get_excel_path()
    
    if not os.path.exists(file_path):
        print(f"⚠️ Файл не существует: {file_path}")
        return 0
    
    try:
        df = pd.read_excel(file_path)
        print(f"📊 Столбцы в Excel: {list(df.columns)}")
        print(f"📊 Всего строк: {len(df)}")
        
        if 'Кейс' not in df.columns:
            print("❌ Столбец 'Кейс' не найден")
            return 0
        
        # Приводим к строке для корректного сравнения
        case_id_str = str(case_id)
        count = len(df[df['Кейс'].apply(lambda x: str(x)) == case_id_str])
        print(f"✅ На кейс {case_id_str} зарегистрировано {count} команд")
        return count
    except Exception as e:
        print(f"❌ Ошибка чтения Excel: {e}")
        print(traceback.format_exc())
        return 0

def get_all_team_names() -> List[str]:
    """Получить список всех названий команд"""
    file_path = get_excel_path()
    
    if not os.path.exists(file_path):
        return []
    
    try:
        df = pd.read_excel(file_path)
        if 'Команда' not in df.columns:
            return []
        return df['Команда'].astype(str).tolist()
    except:
        return []

@app.post("/register")
async def register(team: TeamRegistration):
    print("=" * 50)
    print(f"📥 НОВАЯ ЗАЯВКА")
    print(f"   Команда: {team.teamName}")
    print(f"   Кейс: {team.caseId}")
    print(f"   Капитан: {team.captain}")
    print(f"   Участников: {len(team.members)}")
    print("=" * 50)
    
    try:
        # Проверка 1: Лимит команд на кейс
        current_count = get_case_registration_count(team.caseId)
        print(f"🔍 Проверка лимита: {current_count}/{MAX_TEAMS_PER_CASE}")
        
        if current_count >= MAX_TEAMS_PER_CASE:
            print(f"❌ ОТКАЗ: Лимит превышен!")
            raise HTTPException(
                status_code=400, 
                detail=f"❌ На этот кейс уже зарегистрировано {MAX_TEAMS_PER_CASE} команд. Выберите другой кейс."
            )
        
        # Проверка 2: Уникальность названия команды
        all_teams = get_all_team_names()
        print(f"🔍 Проверка уникальности: {len(all_teams)} команд всего")
        
        if team.teamName in all_teams:
            print(f"❌ ОТКАЗ: Название занято!")
            raise HTTPException(
                status_code=400, 
                detail=f"❌ Команда с названием '{team.teamName}' уже зарегистрирована. Выберите другое название."
            )
        
        # Формируем строку данных
        row = {
            "Дата": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "Команда": team.teamName,
            "Кейс": str(team.caseId),  # Гарантируем строку
            "Капитан": team.captain,
            "Участники": ", ".join(team.members)
        }
        
        print(f"📝 Формируем строку: {row}")
        
        # Сохраняем в Excel
        file_path = get_excel_path()
        if os.path.exists(file_path):
            df = pd.read_excel(file_path)
            df = pd.concat([df, pd.DataFrame([row])], ignore_index=True)
        else:
            df = pd.DataFrame([row])
        
        df.to_excel(file_path, index=False)
        print(f"✅ УСПЕХ: Сохранено в {file_path}")
        print("=" * 50)
        
        return {
            "status": "success", 
            "message": "Команда зарегистрирована",
            "case_info": f"Команд на кейсе: {current_count + 1}/{MAX_TEAMS_PER_CASE}"
        }
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def root():
    return {"message": "Hackathon API is running"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/cases/stats")
def get_case_stats():
    """Получить статистику по кейсам"""
    file_path = get_excel_path()
    if not os.path.exists(file_path):
        return {"message": "Нет зарегистрированных команд"}
    
    try:
        df = pd.read_excel(file_path)
        stats = df['Кейс'].value_counts().to_dict()
        return {
            "stats": stats,
            "max_teams_per_case": MAX_TEAMS_PER_CASE,
            "file_path": file_path
        }
    except Exception as e:
        return {"error": str(e)}

@app.delete("/reset")
def reset_data():
    """Удалить все данные (для тестирования)"""
    file_path = get_excel_path()
    if os.path.exists(file_path):
        os.remove(file_path)
        return {"message": "Данные сброшены"}
    return {"message": "Файл не найден"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)