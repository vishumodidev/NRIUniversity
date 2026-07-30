import { useState, useEffect } from "react";



export default function FacultyForm({ onSubmit, initialData, buttonText }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        designation: '',
        phone: '',

    })

    useEffect(() => {
        if (initialData) {
            setFormData(initialData)
        }
    }, [initialData])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="faculty-form">
            <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="E.G JOHN DOE" />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="email@example.com" />
            </div>
            <div className="form-group">
                <label htmlFor="department">Department</label>
                <input id="department" type="text" name="department" value={formData.department} onChange={handleChange} required placeholder="E.G Computer Science" />
            </div>
            <div className="form-group">
                <label htmlFor="designation">Designation</label>
                <input id="designation" type="text" name="designation" value={formData.designation} onChange={handleChange} required placeholder="E.G Professor" />
            </div>
            <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="0000000000" />
            </div>
            <button type="submit" className="btn btn-primary">{buttonText}</button>
        </form>
    );

}