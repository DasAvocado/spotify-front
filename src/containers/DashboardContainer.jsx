import React, { useState, useEffect } from 'react';
import { getDashboardData, addSong, updateSong, registerUser, loginUser, deleteSong } from '../services/api';
import DashboardPresenter from '../components/DashboardPresenter';
import AuthPresenter from '../components/AuthPresenter';

const DashboardContainer = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [currentSongUrl, setCurrentSongUrl] = useState(null);
    
    const [songToEdit, setSongToEdit] = useState(null);
    
    const loadData = () => {
        getDashboardData()
            .then(data => {
                setDashboardData(data);
                setLoading(false);
            })
            .catch(() => {
                setError(true);
                setLoading(false);
            });
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSaveSong = (e) => {
        e.preventDefault(); 
        const formData = new FormData(e.target);
        const songData = {
            titulo: formData.get('titulo'),
            artista: formData.get('artista'),
            album: formData.get('album'),
            genero: formData.get('genero'),
            audioUrl: formData.get('audioUrl')
        };

        if (songToEdit) {
            updateSong(songToEdit.id, songData).then(() => {
                e.target.reset(); 
                setSongToEdit(null);
                loadData(); 
            }).catch(() => alert("Error al actualizar la canción"));
        } else {
            addSong(songData).then(() => {
                e.target.reset(); 
                loadData(); 
            }).catch(() => alert("Error al guardar la canción"));
        }
    };

    const handleEditClick = (song) => {
        setSongToEdit(song);
    };

    const handleCancelEdit = () => {
        setSongToEdit(null);
    };

const handleDeleteSong = (id) => {
        if (window.confirm("¿Estás seguro de que quieres borrar esta canción?")) {
            
            console.log("1. Clic en borrar. El ID de la canción es:", id);
            
            deleteSong(id)
                .then(() => {
                    console.log("2. Petición exitosa!");
                    loadData();
                    if (currentSongUrl) setCurrentSongUrl(null); 
                })
                .catch((error) => {
                    console.error("3. EL ERROR REAL ES:", error); 
                    alert("Error al borrar la canción");
                });
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newUser = {
            username: formData.get('username'), 
            email: formData.get('email'),
            password: formData.get('password')
        };
        registerUser(newUser).then(() => {
            alert("Usuario creado exitosamente!");
            setCurrentUser({ username: newUser.username, email: newUser.email });
            loadData();
        }).catch(() => alert("Hubo un error al registrar el usuario"));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const credentials = {
            email: formData.get('email'),
            password: formData.get('password')
        };
        
        loginUser(credentials).then(user => {
            if (user && user.username) {
                setCurrentUser(user);
            } else {
                alert("Credenciales incorrectas");
            }
        }).catch(() => alert("Error conectando al servidor o credenciales inválidas"));
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentSongUrl(null); 
    };

    return (
        <div style={{ backgroundColor: '#121212', minHeight: '100vh', position: 'relative', margin: 0, padding: 0, overflow: 'hidden' }}>
            
            {!currentUser && <AuthPresenter onRegister={handleRegister} onLogin={handleLogin} />}

            {currentUser && (
                <div style={{ background: '#000000', height: '60px', padding: '0 30px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', color: 'white' }}>
                    <div style={{ background: '#282828', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '14px' }}>👤 {currentUser.username}</span>
                        <button onClick={handleLogout} style={{ background: 'transparent', color: '#b3b3b3', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                            SALIR
                        </button>
                    </div>
                </div>
            )}
            
            {currentUser && (
                <DashboardPresenter 
                    data={dashboardData} 
                    loading={loading} 
                    error={error} 
                    onSaveSong={handleSaveSong}
                    currentSongUrl={currentSongUrl} 
                    onPlaySong={setCurrentSongUrl} 
                    onDeleteSong={handleDeleteSong}
                    onEditClick={handleEditClick}
                    songToEdit={songToEdit}  
                    onCancelEdit={handleCancelEdit} 
                    />
            )}

        </div>
    );
};

export default DashboardContainer;