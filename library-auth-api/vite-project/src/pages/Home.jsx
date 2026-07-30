import { useFaculty } from "../hooks/useFaculty";
import FacultyList from "../components/FacultyList";

export default function Home() {
    const { faculties, loading, error, removeFaculty } = useFaculty();

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            await removeFaculty(id);
        }
    };

    return (
        <>
            <div className="page-container">
                <h2>Faculty Directory</h2>
                {loading && <p>Loading...</p>}
                {error && <p className="error">{error}</p>}
                {!loading && !error && <FacultyList faculties={faculties} onDelete={handleDelete} />}
            </div>
        </>
    )
}