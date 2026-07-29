import FacultyCard from "./FacultyCard";

export default function FacultyList({ faculties, onDelete }) {
    if (faculties.length === 0) {
        return <div className="empty-state">No faculty Members found</div>
    }
    return (
        <div className="faculty-grid">
            {faculties.map((faculty) => (
                <FacultyCard key={faculty.id || faculty._id} faculty={faculty} onDelete={onDelete} />
            ))}
        </div>
    )
}