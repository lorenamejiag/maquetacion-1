import { useState } from 'react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        level: 'beginner',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Guardar en localStorage y mostrar por consola como pide el requerimiento
        localStorage.setItem('reservaBonsai', JSON.stringify(formData));
        console.log("Datos de reserva capturados:", formData);
        
        alert("¡Gracias por tu solicitud! Nos pondremos en contacto contigo pronto para agendar tu taller.");
        
        setFormData({
            name: '',
            email: '',
            level: 'beginner',
            message: ''
        });
    };

    return (
        <div className="form-container">
            <h1>Reserva un Taller</h1>
            <p>Déjanos tus datos y nos pondremos en contacto para agendar tu primera sesión.</p>
            
            <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                    <label htmlFor="name">Nombre completo</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required 
                        placeholder="Ej. Ana Silva"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="email">Correo electrónico</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required 
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="level">Nivel de experiencia</label>
                    <select 
                        id="level" 
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                    >
                        <option value="beginner">Principiante (Nunca he tenido un Bonsái)</option>
                        <option value="intermediate">Intermedio (Tengo algunos árboles)</option>
                        <option value="advanced">Avanzado (Busco perfeccionar técnicas)</option>
                    </select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="message">Mensaje (Opcional)</label>
                    <textarea 
                        id="message" 
                        name="message" 
                        rows="4" 
                        placeholder="¿Qué te gustaría aprender?"
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>
                
                <button type="submit" className="btn btn-block">Enviar Solicitud</button>
            </form>
        </div>
    );
};

export default BookingForm;
