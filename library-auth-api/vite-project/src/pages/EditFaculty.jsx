import { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import FacultyForm from "../components/FacultyForm";
import { GetFacultyById, updateFaculty } from "../services/facultyServices";


export default function EditFaculty() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [faculty, setFaculty] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchMember = async () => {
            try {

                const res = await GetFacultyById(id);
                setFaculty(res.data);

            } catch (error) {
                alert("Failed to Load faculty Member Profile");
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchMember();
    }, [id, navigate]);

    const handleUpdate = async (formData) => {
        try {
            await updateFaculty(id, formData);
            navigate('/');
        } catch (error) {
            alert('Failed to update record');
        }
    };
    return (
        <>
            <div className="page-container form-page">

                <h2>Edit Faculty</h2>
                {loading ? (<p>Page loading.....</p>) : (<FacultyForm initialData={faculty} onSubmit={handleUpdate} buttonText="Update Faculty" />)}
            </div>
        </>
    )
}