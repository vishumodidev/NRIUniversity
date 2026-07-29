import { useState, useEffect, useCallback } from "react";
import * as facultyService from '../services/facultyServices'

export const usefaculty = () => {
    const [faculties, setFaculties] = useState([]);
    const [loaading, setLoading] = useState(false);
    const [error, setError] = useState(null)



    const fetchFacultyies = usecallbacl(async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await facultyService.getFaculties
            setFaculties(response.data)
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to Fecth Facultries')
        } finally {
            setLoading(false)
        }
    })
    useEffect(() => {
        fetchFacultyies();
    }, [fetchFacultyies])

    const removeFaculty = async (id) => {
        try {
            await facultyService.deleteFaculty(id)
            setFaculties(prev => prev.filter(f => f._id !== id))
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete faculty")
        }
    }
    return { faculties, loaading, error, refresh: fetchFacultyies, removeFaculty }
}