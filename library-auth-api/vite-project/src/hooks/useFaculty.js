import { useState, useEffect, useCallback } from "react";
import * as facultyService from '../services/facultyServices'

export const useFaculty = () => {
    const [faculties, setFaculties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchFacultyies = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await facultyService.getFaculties();
            setFaculties(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch faculty members');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFacultyies();
    }, [fetchFacultyies]);

    const removeFaculty = async (id) => {
        try {
            await facultyService.deleteFaculty(id);
            setFaculties(prev => prev.filter(f => (f.id || f._id) !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete faculty");
        }
    };

    return { faculties, loading, error, refresh: fetchFacultyies, removeFaculty };
};