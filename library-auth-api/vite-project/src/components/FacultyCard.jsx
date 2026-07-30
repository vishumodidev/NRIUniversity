import { Link } from 'react-router-dom';
import { Mail, Phone, BookOpen, Edit2, Trash } from 'lucide-react'


export default function FacultyCard({ faculty, onDelete }) {
    const id = faculty.id || faculty._id;

    return (
        <div className="faculty-card">
            <div className="card-header">
                <div className="avatar">
                    {faculty.name?.charAt(0)}
                </div>
                <div className="header-text">
                    <h3>{faculty.name}</h3>
                    <p className="department">{faculty.department}</p>
                    <p className="role">{faculty.designation || faculty.role}</p>
                </div>
                <div className="card-body">
                    <p><BookOpen size={16} /> <strong>Dept:</strong> {faculty.department}</p>
                    <p><Mail size={16} /> {faculty.email}</p>
                    <p><Phone size={16} /> {faculty.phone || 'N/A'}</p>
                </div>
                <div className="card-actions">
                    <Link to={`/edit/${id}`} className="action-btn edit-btn" title="Edit">
                        <Edit2 size={18} />
                    </Link>
                    <button onClick={() => onDelete(id)} className="action-btn delete-btn" title="Delete">
                        <Trash size={18} />
                    </button>
                </div>
            </div>
        </div>
    )
}