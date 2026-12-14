import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({ task }) {
    // Достаем новые методы из контекста
    const { deleteTask, toggleTask, updateTask, toggleFavorite, toggleHidden } = useTasks();
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    return (
        <div className="task-item">
            {isEditing ? (
                <>
                    <input value={newTitle} onChange={e => setNewTitle(e.target.value)} />
                    <button onClick={handleSave}>Сохранить</button>
                    <button onClick={() => {
                        setNewTitle(task.title);
                        setIsEditing(false);
                    }}>Отмена</button>
                </>
            ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
                    
                    {/* Иконки Избранного и Скрытия */}
                    <button 
                        className={`icon-btn ${task.isFavorite ? 'favorite' : ''}`} 
                        onClick={() => toggleFavorite(task.id)}
                        title="В избранное"
                    >
                        ★
                    </button>
                    <button 
                        className="icon-btn" 
                        onClick={() => toggleHidden(task.id)}
                        title={task.isHidden ? "Показать" : "Скрыть"}
                    >
                        {task.isHidden ? '👁' : '👁'} 
                    </button>

                    {/* Текст задачи и приоритет */}
                    <span className={task.completed ? 'completed' : ''} style={{ flex: 1 }}>
                        {task.title}
                    </span>
                    <span className={`priority ${task.priority}`}>{task.priority}</span>

                    {/* Кнопки управления */}
                    <button onClick={() => setIsEditing(true)}>Изменить</button>
                    <button onClick={() => toggleTask(task.id)}>
                        {task.completed ? 'Вернуть' : 'Готово'}
                    </button>
                    <button onClick={() => deleteTask(task.id)}>Удалить</button>
                </div>
            )}
        </div>
    )
}

export default TaskItem;