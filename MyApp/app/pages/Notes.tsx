import { useState } from "react";


interface Note {
    id: number;
    title: string;
    content: string;
}


export default function Notes() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);

    const saveNote = () => {
        const trimmedTitle = title.trim()
        const trimmedContent = content.trim()
        if (!trimmedTitle && !trimmedContent) return

        if (editingId !== null) {
            setNotes(notes.map(n =>
                n.id === editingId ? { ...n, title: trimmedTitle, content: trimmedContent } : n
            ))
            setEditingId(null)
        } else {
            setNotes([{ id: Date.now(), title: trimmedTitle, content: trimmedContent }, ...notes])
        }
        setTitle('')
        setContent('')
    }


    const editNote = (note: Note) => {
        setEditingId(note.id)
        setTitle(note.title)
        setContent(note.content)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setTitle('')
        setContent('')
    }

    const deleteNote = (id: number) => {
        if (editingId === id) cancelEdit()
        setNotes(notes.filter(n => n.id !== id))
    }


    return (
        <div className="notes-app">
            <h1>My Notes</h1>
            <div className="notes-form">
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Note Title"
                />
                <textarea
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="Note Content"
                    rows={4}
                />
                <div className="notes-form-buttons">
                    {editingId !== null && (
                        <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                    )}
                    <button onClick={saveNote}>{editingId !== null ? 'Update' : 'Add Note'}</button>
                </div>
            </div>


            {notes.length === 0 ? (
                <p className="notes-empty">No notes yet. Add one above!</p>
            ) : (
                <ul className="notes-list">
                    {notes.map(note => (
                        <li key={note.id} className={editingId === note.id ? 'editing' : ''}>
                            <div className="note-body">
                                {note.title && <strong className="note-title">{note.title}</strong>}
                                {note.content && <p className="note-content">{note.content}</p>}
                            </div>
                            <div className="note-actions">
                                <button onClick={() => editNote(note)}>Edit</button>
                                <button onClick={() => deleteNote(note.id)}>✕</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )

}