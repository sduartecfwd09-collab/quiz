import React, { useState } from 'react';
import '../styles/admin.css';
import AdminUsers from './Admin/AdminUsers';
import AdminPinguinos from './Admin/AdminPinguinos';
import AdminBuzon from './Admin/AdminBuzon';
import AdminContacto from './Admin/AdminContacto';

function AdminPanel() {
    const [seccionActiva, setSeccionActiva] = useState('usuarios');

    const renderSeccion = () => {
        switch (seccionActiva) {
            case 'usuarios': return <AdminUsers />;
            case 'pinguinos': return <AdminPinguinos />;
            case 'buzon': return <AdminBuzon />;
            case 'contacto': return <AdminContacto />;
            default: return <AdminUsers />;
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-card">
                <h2 className="admin-title">Panel de Administración</h2>

                <div className="admin-navbar">
                    <button
                        className={`admin-nav-button ${seccionActiva === 'usuarios' ? 'active' : ''}`}
                        onClick={() => setSeccionActiva('usuarios')}>
                        Usuarios
                    </button>
                    <button
                        className={`admin-nav-button ${seccionActiva === 'pinguinos' ? 'active' : ''}`}
                        onClick={() => setSeccionActiva('pinguinos')}>
                        Pingüinos
                    </button>
                    <button
                        className={`admin-nav-button ${seccionActiva === 'buzon' ? 'active' : ''}`}
                        onClick={() => setSeccionActiva('buzon')}>
                        Buzón de Preguntas
                    </button>
                    <button
                        className={`admin-nav-button ${seccionActiva === 'contacto' ? 'active' : ''}`}
                        onClick={() => setSeccionActiva('contacto')}>
                        Contacto
                    </button>
                </div>

                <div className="admin-content" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    {renderSeccion()}
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;
