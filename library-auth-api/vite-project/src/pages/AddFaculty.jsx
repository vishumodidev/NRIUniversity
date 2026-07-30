import { useNavigate } from 'react-router-dom';
import FacultyForm from '../components/FacultyForm';
import { createFaculty } from '../services/facultyServices';

export default function AddFaculty() {
    const navigate = useNavigate();

    const handleCreate = async (formData) => {
        try {
            await createFaculty(formData)
            navigate('/');
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating faculty member')
        }

    }
    return (
        <>
            <div className="page-container form-page">
                <h2>Add New Faculty Member</h2>
                <FacultyForm onSubmit={handleCreate} buttonText="Save Faculty" />
            </div>
        </>

    )
}