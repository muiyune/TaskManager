import { useState } from "react";
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from "../context/TaskContext";

const PRIORITY_ORDER = { 'Высокий': 3, 'Средний': 2, 'Низкий': 1 };

function Home() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('newest');
    const [search, setSearch] = useState('');

    const filteredTasks = tasks
        .filter(task => {
            // ЛОГИКА ФИЛЬТРАЦИИ ОБНОВЛЕНА
            let matchesFilter = false;

            if (filter === 'hidden') {
                // Вкладка "Скрытые": показываем ВСЕ скрытые задачи (и выполненные, и активные)
                matchesFilter = task.isHidden; 
            } else {
                // Для всех остальных вкладок скрытые задачи СКРЫВАЕМ
                if (task.isHidden) return false;

                if (filter === 'all') matchesFilter = true;
                if (filter === 'active') matchesFilter = !task.completed;
                if (filter === 'completed') matchesFilter = task.completed;
                if (filter === 'favorites') matchesFilter = task.isFavorite;
            }

            const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
            return matchesFilter && matchesSearch;
        })
        .sort((a, b) => {
            if (sort === "oldest") return a.id - b.id;
            if (sort === "priority-desc") return (PRIORITY_ORDER[b.priority] || 0) - (PRIORITY_ORDER[a.priority] || 0) || b.id - a.id;
            if (sort === "priority-asc") return (PRIORITY_ORDER[a.priority] || 0) - (PRIORITY_ORDER[b.priority] || 0) || b.id - a.id;
            return b.id - a.id;
        });

    return (
        <main className="container">
            <div className="system-tag">SYSTEM ---- TASKS</div>
            <h1>Мои задачи</h1>
            
            <TaskForm />
            
            <input
                className="search"
                type="text"
                placeholder="Поиск задач"
                value={search}
                onChange={e => setSearch(e.target.value)} 
            />

            <div className="toolbar">
                <div className="filter-tabs">
                    <button className={`tab-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Все</button>
                    <button className={`tab-btn ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>Активные</button>
                    <button className={`tab-btn ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>Выполненные</button>
                    <button className={`tab-btn ${filter === 'favorites' ? 'active' : ''}`} onClick={() => setFilter('favorites')}>★ Избранные</button>
                    <button className={`tab-btn ${filter === 'hidden' ? 'active' : ''}`} onClick={() => setFilter('hidden')}>Скрытые</button>
                </div>

                <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="newest">Сначала новые</option>
                    <option value="oldest">Сначала старые</option>
                    <option value="priority-desc">По приоритету (Высокий - Низкий)</option>
                    <option value="priority-asc">По приоритету (Низкий - Высокий)</option>
                </select>
            </div>

            <TaskList tasks={filteredTasks} />
        </main>
    )
}

export default Home;