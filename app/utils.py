import pandas as pd
import os
from datetime import datetime

FILE_NAME = "submissions.xlsx"

def save_registration( dict):
    # Формируем строку данных
    row = {
        "Дата": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "Команда": data['teamName'],
        "Кейс": data['caseId'],
        "Капитан": data['captain'],
        "Участники": ", ".join(data['members'])
    }
    
    # Если файл есть - читаем и добавляем, если нет - создаем новый DataFrame
    if os.path.exists(FILE_NAME):
        df = pd.read_excel(FILE_NAME)
        df = pd.concat([df, pd.DataFrame([row])], ignore_index=True)
    else:
        df = pd.DataFrame([row])
    
    # Сохраняем
    df.to_excel(FILE_NAME, index=False)