import { useState } from 'react'
import axios from 'axios' // HTTP-библиотека вместо fetch 
import './App.css'

function App() {
  // память компонента: посты, статус загрузки, текст ошибки
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const loadPosts = async () => {
    setLoading(true)
    setError('')
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
        setPosts(response.data)
    } catch (err) {
        console.error('Произошла ошибка:', err)
        setError('Не удалось загрузить данные. Проверьте интернет и попробуйте снова.')
    } finally {
        setLoading(false)
    }
    }

    return (
    <main className="container">
        <header className="page-header">
        <h1>Каталог постов</h1>
        <p>Нажми на кнопку, чтобы загрузить данные с сервера.</p>
        </header>

        <button onClick={loadPosts} disabled={loading}>
        {loading ? 'Загрузка...' : 'Загрузить посты'}
        </button>

        {error && <p className="error" role="alert">{error}</p>}

      {/* перечень однотипных элементов — семантически список ul, каждый элемент — li */}
        <ul className="posts-container">
        {posts.map(post => (
            <li key={post.id}>
            <article className="post-card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
            </article>
            </li>
        ))}
        </ul>
    </main>
    )
}

export default App