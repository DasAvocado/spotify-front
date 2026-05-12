import React from 'react';

const inputStyle = {
    padding: '12px',
    borderRadius: '4px',
    border: '1px solid transparent',
    background: '#333333',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'sans-serif'
};

const DashboardPresenter = ({ data, loading, error, onSaveSong, currentSongUrl, onPlaySong, onDeleteSong, onEditClick, songToEdit, onCancelEdit }) => {
    if (loading) return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Cargando tu biblioteca... 🎧</h2>;
    if (error) return <h2 style={{ color: '#ff4d4d', textAlign: 'center', marginTop: '50px' }}>Error de conexión con el servidor.</h2>;

    return (
        <div style={{ display: 'flex', height: 'calc(100vh - 60px)', color: '#b3b3b3', fontFamily: 'sans-serif' }}>
            
            {/* BARRA LATERAL */}
            <div style={{ width: '240px', backgroundColor: '#000000', padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h2 style={{ color: 'white', paddingLeft: '12px', margin: 0, fontSize: '24px' }}>
                    <span style={{ color: '#1db954', marginRight: '8px' }}>🎵</span> Spotify
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '14px', fontWeight: 'bold' }}>
                    <li style={{ color: 'white', padding: '0 12px', cursor: 'pointer' }}>🏠 Inicio</li>
                    <li style={{ padding: '0 12px', cursor: 'pointer' }}>🔍 Buscar</li>
                    <li style={{ padding: '0 12px', cursor: 'pointer' }}>📚 Tu Biblioteca</li>
                </ul>
            </div>

            {/* CONTENIDO PRINCIPAL */}
            <div style={{ flex: 1, padding: '30px 40px', overflowY: 'auto', background: 'linear-gradient(180deg, #2a2a2a 0%, #121212 100%)', paddingBottom: '100px' }}>
                
                <h1 style={{ color: 'white', fontSize: '32px', marginTop: 0, marginBottom: '30px' }}>¡Hola de nuevo!</h1>

                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                    
                    {/* SECCIÓN CATÁLOGO */}
                    <div style={{ flex: '2', minWidth: '450px' }}>
                        <h2 style={{ color: 'white', borderBottom: '1px solid #282828', paddingBottom: '10px', fontSize: '20px' }}>
                            Canciones Disponibles ({data?.catalog?.length || 0})
                        </h2>
                        
                        {data?.catalog?.length === 0 ? (
                            <p style={{ marginTop: '20px' }}>No hay canciones. ¡Sé el primero en añadir una!</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '20px' }}>
                                {data?.catalog?.map((song, index) => (
                                    <div key={index} 
                                         style={{ display: 'flex', alignItems: 'center', padding: '10px 15px', borderRadius: '5px', transition: 'background 0.2s', cursor: 'pointer' }}
                                         onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2a2a2a'}
                                         onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                         onClick={() => onPlaySong(song.audioUrl)}> 
                                        
                                        <div style={{ width: '40px', height: '40px', backgroundColor: '#282828', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '4px', marginRight: '15px', color: '#1db954' }}>
                                            {currentSongUrl === song.audioUrl ? '🔊' : '▶'}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ color: currentSongUrl === song.audioUrl ? '#1db954' : 'white', margin: '0 0 4px 0', fontSize: '16px', fontWeight: 'normal' }}>{song.titulo}</h4>
                                            <span style={{ fontSize: '14px' }}>{song.artista}</span>
                                        </div>
                                        <div style={{ flex: 1, fontSize: '14px' }}>{song.album}</div>
                                        <div style={{ flex: 1, fontSize: '14px' }}>{song.genero}</div>
                                        
                                        {/* NUEVO BOTÓN DE EDITAR */}
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation(); // Evita que suene al editar
                                                onEditClick(song);
                                            }} 
                                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '5px', marginRight: '5px' }}
                                            title="Editar canción"
                                        >
                                            ✏️
                                        </button>

                                        {/* BOTÓN DE BORRAR */}
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation(); // Evita que suene al borrar
                                                onDeleteSong(song.id);
                                            }} 
                                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '5px' }}
                                            title="Eliminar canción"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* SECCIÓN FORMULARIO */}
                    <div style={{ flex: '1', minWidth: '300px', backgroundColor: '#181818', padding: '25px', borderRadius: '8px', height: 'fit-content' }}>
                    {/* TRUCO: La 'key' hace que el formulario se reinicie cuando cambiamos de canción */}
                        <form onSubmit={onSaveSong} key={songToEdit ? songToEdit.id : 'new-song'} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <h3 style={{ color: 'white', marginTop: 0 }}>{songToEdit ? '✏️ Editar Canción' : '🎵 Añadir Nueva Canción'}</h3>

                            <input 
                                style={inputStyle}
                                type="text" 
                                name="titulo" 
                                placeholder="Título" 
                                defaultValue={songToEdit ? songToEdit.titulo : ''} 
                                required 
                            />
                            <input 
                                style={inputStyle}
                                type="text" 
                                name="artista" 
                                placeholder="Artista" 
                                defaultValue={songToEdit ? songToEdit.artista : ''} 
                                required 
                            />
                            <input 
                                style={inputStyle}
                                type="text" 
                                name="album" 
                                placeholder="Álbum" 
                                defaultValue={songToEdit ? songToEdit.album : ''} 
                            />
                            <input 
                                style={inputStyle}
                                type="text" 
                                name="genero" 
                                placeholder="Género" 
                                defaultValue={songToEdit ? songToEdit.genero : ''} 
                            />
                            <input 
                                style={inputStyle}
                                type="url" 
                                name="audioUrl" 
                                placeholder="URL del Audio" 
                                defaultValue={songToEdit ? songToEdit.audioUrl : ''} 
                                required 
                            />

                            <button type="submit" style={{ padding: '12px', borderRadius: '20px', border: 'none', background: '#1db954', color: 'black', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
                                {songToEdit ? 'Guardar Cambios' : 'Añadir Canción'}
                            </button>

                            {/* Botón para cancelar la edición si nos arrepentimos */}
                            {songToEdit && (
                                <button type="button" onClick={onCancelEdit} style={{ padding: '12px', borderRadius: '20px', border: '1px solid #b3b3b3', background: 'transparent', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                                    Cancelar
                                </button>
                            )}
                        </form>
                    </div>

                </div>
            </div>

            {/* BARRA DE REPRODUCCIÓN INFERIOR */}
            <div style={{ position: 'fixed', bottom: 0, left: 0, width: '100%', height: '90px', backgroundColor: '#181818', borderTop: '1px solid #282828', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
                {currentSongUrl ? (
                    <audio 
                        controls 
                        autoPlay 
                        src={currentSongUrl} 
                        style={{ width: '600px', height: '40px', outline: 'none' }} 
                    />
                ) : (
                    <div style={{ color: '#b3b3b3', fontSize: '14px' }}>
                        Selecciona una canción para reproducir
                    </div>
                )}
            </div>

        </div>
    );
};

export default DashboardPresenter;