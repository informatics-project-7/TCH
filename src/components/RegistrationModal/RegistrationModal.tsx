import { useState } from 'react';
import { casesData } from '../../data/casesData';
import styles from './RegistrationModal.module.css';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal = ({ isOpen, onClose }: Props) => {
  const [teamName, setTeamName] = useState('');
  const [caseId, setCaseId] = useState('');
  const [captain, setCaptain] = useState('');
  const [members, setMembers] = useState<string[]>(['']);

  const MAX_MEMBERS = 4;

  const addMember = () => {
    if (members.length < MAX_MEMBERS) {
      setMembers([...members, '']);
    }
  };

  const updateMember = (idx: number, val: string) => {
    const newMembers = [...members];
    newMembers[idx] = val;
    setMembers(newMembers);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      teamName,
      caseId,
      captain,
      members: members.filter(m => m.trim() !== '')
    };

    try {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (res.ok) {
        alert('✅ Успешная регистрация!');
        onClose();
      } else {
        alert(`❌ Ошибка: ${data.detail || 'Не удалось зарегистрироваться'}`);
      }
    } catch (err) {
      alert('❌ Нет соединения с сервером');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose}>×</button>
        <h2>Регистрация команды</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            required
            placeholder="Название команды"
            className={styles.input}
            value={teamName}
            onChange={e => setTeamName(e.target.value)}
          />

          <select
            required
            className={styles.input}
            value={caseId}
            onChange={e => setCaseId(e.target.value)}
          >
            <option value="">Выберите кейс</option>
            {casesData.map((caseItem) => (
              <option key={caseItem.id} value={caseItem.id}>
                {caseItem.id}. {caseItem.partner} — {caseItem.title}
              </option>
            ))}
          </select>

          <input
            required
            placeholder="ФИО Капитана"
            className={styles.input}
            value={captain}
            onChange={e => setCaptain(e.target.value)}
          />

          <div className={styles.membersBlock}>
            <label>Участники:</label>
            {members.map((m, i) => (
              <input
                key={i}
                placeholder={`Участник ${i + 1}`}
                className={styles.input}
                value={m}
                onChange={e => updateMember(i, e.target.value)}
              />
            ))}
            {members.length < MAX_MEMBERS && (
              <button type="button" onClick={addMember} className={styles.addBtn}>
                + Добавить участника
              </button>
            )}
            <p className={styles.memberLimit}>
              {members.length} / {MAX_MEMBERS} участников
            </p>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Отправить заявку
          </button>
        </form>
      </div>
    </div>
  );
};