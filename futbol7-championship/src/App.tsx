import { useState } from 'react'
import { Calendar, MapPin, Trophy, Star, Award, Users, Flag, Medal, Crown, ChevronLeft, ChevronRight } from 'lucide-react'
import cindyImage from './assets/Cindy Yamileth Ventura.jpg?url'
import kevinImage from './assets/KEVIN BENITEZ.jpg?url'
import dianaImage from './assets/DIANA ROGEL.jpg?url'
import maxImage from './assets/MAX STEVE LOPEZ.jpg?url'
import claudiaImage from './assets/CLAUDIA THE BEST.jpg?url'
import bryanImage from './assets/BRYAN ERNESTO.jpg?url'
import f7Femenino1 from './assets/F7 FEMENINO 1.jpg?url'
import f7FemeninoNegro1 from './assets/F7 FEMENINO NEGRO 1.jpg?url'
import f7Masculino1 from './assets/F7 MASCULINO 1.jpg?url'
import f7Masculino4 from './assets/F7 MASCULINO 4.jpg?url'
import copaNaciones1 from './assets/452229678_869243045223373_7811328081757917026_n.jpg?url'
import copaNaciones2 from './assets/452255016_869242718556739_4001153662546225527_n.jpg?url'
import copaAmericaFemenina1 from './assets/F7 FEMENINA  N - B.JPG?url'
import copaAmericaFemenina2 from './assets/SELECCION F7 FEMENINA 1.jpg?url'
import copaAmericaMasculina1 from './assets/F7 MASCULINO MX1.jpg?url'
import copaAmericaMasculina2 from './assets/SELECCION F7 MASCULINA AZUL 1.jpg?url'
import mundialBrasil1 from './assets/IMG-20250902-WA0027.jpg?url'
import mundialBrasil2 from './assets/_FI_8204.jpg?url'
import mundialBrasil4 from './assets/F7 MASCULINO MX1.jpg?url'
import mundialBrasilFemeninaCorrecta from './assets/_MG_2373 2.jpg?url'
import seleccionesF7 from './assets/SELECCIONES F7.jpg?url'
import './App.css'

function App() {
  // Componente de prueba para verificar si Lucide React funciona
  const TestIcon = () => {
    try {
      return <Trophy size={24} color="red" />
    } catch (error) {
      console.error('Error con Lucide React:', error)
      return <span>❌</span>
    }
  }

  // Estado para el carrusel
  const [currentYear, setCurrentYear] = useState(0)
  const years = [2022, 2023, 2024]
  
  const nextYear = () => {
    setCurrentYear((prev) => (prev + 1) % years.length)
  }
  
  const prevYear = () => {
    setCurrentYear((prev) => (prev - 1 + years.length) % years.length)
  }

  const handleSocialShare = (platform: string) => {
    const officialUrl = 'https://www.football7official.com/noticia/794/el-salvador-confirmed-for-the-football-7-world-championship-in-curitiba'
    const title = 'El Salvador confirmed for the Football 7 World Championship in Curitiba'
    
    let shareUrl = ''
    
    switch(platform) {
      case 'whatsapp':
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + officialUrl)}`
        break
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(officialUrl)}`
        break
      case 'twitter':
        shareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(officialUrl)}`
        break
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank')
    }
  }
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <Trophy className="logo-icon" />
            <span>Fútbol7 ES</span>
            <TestIcon />
          </div>
          <nav className="nav">
            <a href="#home">Inicio</a>
            <a href="#international-history">Historia</a>
            <a href="#national-league">Liga Nacional</a>
            <a href="#best-players">Mejores Jugadores</a>
            <a href="#about">Acerca de</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="tags">
              <span className="tag news">NOTICIAS</span>
              <span className="tag championship">CAMPEONATO MUNDIAL</span>
            </div>
            <h1 className="hero-title">
              El Salvador confirmado para el Campeonato Mundial de Fútbol 7 en Curitiba
            </h1>
            <p className="hero-subtitle">
              La selección nacional de El Salvador competirá por el título más importante del deporte del 21 al 24 de agosto en la capital de Paraná.
            </p>
            <div className="hero-meta">
              <div className="date-author">
                <span className="date">10/06/2025 09h00</span>
                <span className="author">Por: Fernanda Moura</span>
              </div>
              <div className="social-share">
                <button className="social-btn whatsapp" onClick={() => handleSocialShare('whatsapp')}>
                  📱
                </button>
                <button className="social-btn facebook" onClick={() => handleSocialShare('facebook')}>
                  📘
                </button>
                <button className="social-btn twitter" onClick={() => handleSocialShare('twitter')}>
                  🐦
                </button>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="team-photo">
              <img 
                src={seleccionesF7} 
                alt="Selecciones de Fútbol 7 El Salvador" 
                className="team-image"
              />
            </div>
          </div>
                </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">16</div>
              <div className="stat-label">Equipos participantes de diferentes continentes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4</div>
              <div className="stat-label">Días de competencia intensa</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Transmisión en vivo por YouTube</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2018</div>
              <div className="stat-label">Año del último campeonato en Curitiba</div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Historia Internacional Section */}
      <section className="international-history" id="international-history">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <Flag className="section-icon" />
              Historia Internacional de El Salvador
            </h2>
            <p className="section-subtitle">Nuestro recorrido en competencias internacionales de Fútbol 7</p>
          </div>
          
          <div className="timeline">
            {/* Mundial Puebla 2023 */}
            <div className="timeline-item">
              <div className="timeline-marker">
                <Medal className="marker-icon" />
              </div>
              <div className="timeline-content">
                <div className="event-header">
                  <h3 className="event-title">MUNDIAL DE FÚTBOL 7 - PUEBLA MÉXICO 2023</h3>
                  <span className="event-year">2023</span>
                </div>
                <p className="event-description">
                  Primer mundial donde El Salvador participa con ambas Selecciones Femenina y Masculina.
                </p>
                <div className="event-results">
                  <div className="result-item female">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Femenina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={f7Femenino1} alt="Selección Femenina F7 en Puebla México 2023" />
                        </div>
                        <div className="photo-item">
                          <img src={f7FemeninoNegro1} alt="Selección Femenina F7 en Puebla México 2023" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Histórica participación llegando por primera vez a Semifinal</p>
                      <p>Derrota contra Brasil en semifinal</p>
                      <p>Derrota 2-1 contra Chile en disputa por 3° lugar</p>
                      <div className="final-position">
                        <Crown className="position-icon" />
                        <span>4° Lugar Mundial</span>
                      </div>
                    </div>
                  </div>
                  <div className="result-item male">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Masculina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={f7Masculino1} alt="Selección Masculina F7 en Puebla México 2023" />
                        </div>
                        <div className="photo-item">
                          <img src={f7Masculino4} alt="Selección Masculina F7 en Puebla México 2023" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Eliminada en fase de grupo por diferencia de goles</p>
                      <p>Derrota contra Argentina en penales</p>
                      <div className="final-position">
                        <Crown className="position-icon" />
                        <span>9° Lugar Mundial</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copa América 2024 */}
            <div className="timeline-item">
              <div className="timeline-marker">
                <Trophy className="marker-icon" />
              </div>
              <div className="timeline-content">
                <div className="event-header">
                  <h3 className="event-title">COPA AMÉRICA - BUENOS AIRES ARGENTINA 2024</h3>
                  <span className="event-year">2024</span>
                </div>
                <p className="event-description">
                  Segunda participación en un evento internacional de gran magnitud.
                </p>
                <div className="event-results">
                  <div className="result-item male">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Masculina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={copaAmericaMasculina1} alt="Selección Masculina F7 en Copa América Buenos Aires 2024" />
                        </div>
                        <div className="photo-item">
                          <img src={copaAmericaMasculina2} alt="Selección Masculina F7 en Copa América Buenos Aires 2024" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Clasificó en fase de grupo</p>
                      <p>Enfrentó a los Campeones del Mundo MÉXICO</p>
                      <p>Eliminados en cuartos de final</p>
                    </div>
                  </div>
                  <div className="result-item female">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Femenina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={copaAmericaFemenina1} alt="Selección Femenina F7 en Copa América Buenos Aires 2024" />
                        </div>
                        <div className="photo-item">
                          <img src={copaAmericaFemenina2} alt="Selección Femenina F7 en Copa América Buenos Aires 2024" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Empató contra Argentina y Chile</p>
                      <p>Quedó fuera de las semifinales</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copa de Naciones 2024 */}
            <div className="timeline-item highlight">
              <div className="timeline-marker">
                <Award className="marker-icon" />
              </div>
              <div className="timeline-content">
                <div className="event-header">
                  <h3 className="event-title">COPA DE NACIONES - BUENOS AIRES, ARGENTINA 2024</h3>
                  <span className="event-year">2024</span>
                </div>
                <p className="event-description">
                  Primera participación en este campeonato con resultado histórico.
                </p>
                <div className="event-results">
                  <div className="result-item male">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Masculina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={copaNaciones1} alt="Selección Masculina F7 en Copa de Naciones Buenos Aires 2024" />
                        </div>
                        <div className="photo-item">
                          <img src={copaNaciones2} alt="Selección Masculina F7 en Copa de Naciones Buenos Aires 2024" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Enfrentó a Colombia en semifinal</p>
                      <p>Histórica victoria en penales contra Colombia</p>
                      <p>Llegó a la Final contra Uruguay</p>
                      <p>Derrota 2-1 en uno de los partidos más emocionantes</p>
                      <div className="final-position champion">
                        <Crown className="position-icon" />
                        <span>2° Lugar Copa de Naciones</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mundial Brasil 2025 */}
            <div className="timeline-item">
              <div className="timeline-marker">
                <Flag className="marker-icon" />
              </div>
              <div className="timeline-content">
                <div className="event-header">
                  <h3 className="event-title">WORLD CHAMPIONSHIP F7 - CURITIBA, BRASIL 2025</h3>
                  <span className="event-year">2025</span>
                </div>
                <p className="event-description">
                  Segunda participación en un mundial para ambas selecciones.
                </p>
                <div className="event-results">
                  <div className="result-item female">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Femenina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={mundialBrasil2} alt="Selección Femenina F7 en Mundial Brasil 2025" />
                        </div>
                        <div className="photo-item">
                          <img src={mundialBrasilFemeninaCorrecta} alt="Selección Femenina F7 en Mundial Brasil 2025" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Eliminada en fase de grupo</p>
                    </div>
                  </div>
                  <div className="result-item male">
                    <div className="result-category">
                      <Users className="category-icon" />
                      <span>Selección Masculina</span>
                    </div>
                    <div className="result-photos">
                      <div className="photo-grid">
                        <div className="photo-item">
                          <img src={mundialBrasil1} alt="Selección Masculina F7 en Mundial Brasil 2025" />
                        </div>
                        <div className="photo-item">
                          <img src={mundialBrasil4} alt="Selección Masculina F7 en Mundial Brasil 2025" />
                        </div>
                      </div>
                    </div>
                    <div className="result-details">
                      <p>Eliminada en fase de grupo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liga Nacional Section */}
      <section className="national-league" id="national-league">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <Trophy className="section-icon" />
              Liga Mayor de Fútbol 7, El Salvador
            </h2>
            <p className="section-subtitle">Desarrollando el Fútbol 7 a nivel nacional desde 2021</p>
          </div>
          
          <div className="league-info">
            <div className="league-description">
              <p>
                La Federación Salvadoreña de Fútbol 7 desarrolla el Fútbol 7 a nivel nacional, 
                creador de la Liga Mayor de Fútbol 7, donde compiten por el reconocimiento al 
                mejor club de Fútbol 7 en El Salvador.
              </p>
              <div className="league-stats">
                <div className="stat">
                  <span className="stat-number">2021</span>
                  <span className="stat-label">Año de inicio</span>
                </div>
                <div className="stat">
                  <span className="stat-number">5°</span>
                  <span className="stat-label">Edición actual</span>
                </div>
              </div>
            </div>
          </div>

          <div className="champions-grid">
            <div className="champions-category">
              <h3 className="category-title">
                <Users className="category-icon" />
                Categoría Femenina
              </h3>
              <div className="champions-list">
                <div className="champion-item">
                  <span className="champion-year">2021</span>
                  <span className="champion-team">Las Indecisas.com</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Apertura 2022</span>
                  <span className="champion-team">Jogo Bonito</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Clausura 2022</span>
                  <span className="champion-team">Soccer Woman</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Apertura 2023</span>
                  <span className="champion-team">F7 The New</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Clausura 2023</span>
                  <span className="champion-team">Jogo Bonito</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Apertura 2024</span>
                  <span className="champion-team">San Francisco F7</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Clausura 2024</span>
                  <span className="champion-team">Palmeiras F7</span>
                </div>
              </div>
            </div>

            <div className="champions-category">
              <h3 className="category-title">
                <Users className="category-icon" />
                Categoría Masculina
              </h3>
              <div className="champions-list">
                <div className="champion-item">
                  <span className="champion-year">2021</span>
                  <span className="champion-team">Katagui F7</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">2022</span>
                  <span className="champion-team">F7 The New</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Apertura 2023</span>
                  <span className="champion-team">24 de Junio de Oriente</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Clausura 2023</span>
                  <span className="champion-team">Sivar F7</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Apertura 2024</span>
                  <span className="champion-team">Palmeiras F7</span>
                </div>
                <div className="champion-item">
                  <span className="champion-year">Clausura 2024</span>
                  <span className="champion-team">Asia F.C</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Best Players Section */}
      <section className="best-players" id="best-players">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <Crown className="section-icon" />
              THE BEST F7 PLAYER - EL SALVADOR
            </h2>
            <p className="section-subtitle">Reconocimiento a los mejores jugadores basado en talento, capacidades físicas y técnicas</p>
          </div>
          
          <div className="carousel-container">
            <div className="carousel-header">
              <h3 className="carousel-year-title">{years[currentYear]}</h3>
              <div className="carousel-controls">
                <button className="carousel-btn" onClick={prevYear}>
                  <ChevronLeft size={24} />
                </button>
                <div className="carousel-dots">
                  {years.map((year, index) => (
                    <button
                      key={year}
                      className={`carousel-dot ${index === currentYear ? 'active' : ''}`}
                      onClick={() => setCurrentYear(index)}
                    >
                      {year}
                    </button>
                  ))}
                </div>
                <button className="carousel-btn" onClick={nextYear}>
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
            
            <div className="carousel-content">
              <div className="carousel-slide">
                {currentYear === 0 && (
                  <div className="players-category">
                    <div className="player-item female">
                      <div className="player-image">
                        <img src={cindyImage} alt="Cindy Yamileth Ventura" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Women's Category</span>
                        </div>
                        <div className="player-name">Cindy Yamileth Ventura</div>
                        <div className="player-year">THE BEST F7 PLAYER 2022</div>
                      </div>
                    </div>
                    <div className="player-item male">
                      <div className="player-image">
                        <img src={kevinImage} alt="Kevin Benitez" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Men's Category</span>
                        </div>
                        <div className="player-name">Kevin Benitez</div>
                        <div className="player-year">THE BEST F7 PLAYER 2022</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {currentYear === 1 && (
                  <div className="players-category">
                    <div className="player-item female">
                      <div className="player-image">
                        <img src={dianaImage} alt="Diana Alejandra Rogel" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Women's Category</span>
                        </div>
                        <div className="player-name">Diana Alejandra Rogel</div>
                        <div className="player-year">THE BEST F7 PLAYER 2023</div>
                      </div>
                    </div>
                    <div className="player-item male">
                      <div className="player-image">
                        <img src={maxImage} alt="Max Steve López" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Men's Category</span>
                        </div>
                        <div className="player-name">Max Steve López</div>
                        <div className="player-year">THE BEST F7 PLAYER 2023</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {currentYear === 2 && (
                  <div className="players-category">
                    <div className="player-item female">
                      <div className="player-image">
                        <img src={claudiaImage} alt="Claudia Maria Morales" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Women's Category</span>
                        </div>
                        <div className="player-name">Claudia Maria Morales</div>
                        <div className="player-year">THE BEST F7 PLAYER 2024</div>
                      </div>
                    </div>
                    <div className="player-item male">
                      <div className="player-image">
                        <img src={bryanImage} alt="Bryan Ernesto Rosa" />
                      </div>
                      <div className="player-info">
                        <div className="player-category">
                          <Users className="category-icon" />
                          <span>Men's Category</span>
                        </div>
                        <div className="player-name">Bryan Ernesto Rosa</div>
                        <div className="player-year">THE BEST F7 PLAYER 2024</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-image">
              <div className="football-stadium">
                <div className="stadium-field">
                  <div className="field-lines"></div>
                  <div className="center-circle"></div>
                  <div className="goal-left"></div>
                  <div className="goal-right"></div>
                  <div className="football">
                    <div className="football-pattern"></div>
          </div>
                </div>
                <div className="stadium-info">
                  <Trophy size={24} />
                  <span>Campeonato Mundial 2025</span>
                </div>
              </div>
            </div>
            <div className="about-text">
              <div className="rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="#FFD700" />
                  ))}
                </div>
                <span className="rating-text">4.97/5 de los fanáticos</span>
              </div>
              <h2 className="about-title">
                Estamos apasionados por llevar el fútbol 7 a nuevas alturas y crear momentos históricos en el deporte.
              </h2>
              <p className="about-description">
                El Salvador está oficialmente confirmado para el Campeonato Mundial de Fútbol 7, que se realizará en Brasil del 21 al 24 de agosto, en la ciudad de Curitiba, capital del estado de Paraná. El torneo reunirá a las mejores selecciones nacionales del mundo en una emocionante batalla por el título más prestigioso del deporte.
              </p>
              <div className="about-details">
                <div className="detail-item">
                  <Calendar size={20} />
                  <span>21-24 de Agosto, 2025</span>
            </div>
                <div className="detail-item">
                  <MapPin size={20} />
                  <span>Curitiba, Paraná - Brasil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="article-content" id="championship">
        <div className="container">
          <div className="article-text">
            <p>
              Con cada nueva confirmación, la expectativa por el Campeonato Mundial crece. Equipos de diferentes continentes participarán, mostrando la fuerza y expansión global del Fútbol 7. El torneo contará tanto con potencias tradicionales como con naciones debutantes, reforzando el espíritu internacional e inclusivo del evento.
            </p>
            <p>
              La ciudad de Curitiba, que anteriormente albergó grandes torneos como el Campeonato Mundial de 2018, volverá a ser escenario de momentos históricos en el deporte. Todos los partidos serán transmitidos en vivo por el canal oficial de Fútbol 7 en YouTube, Goat, permitiendo que fanáticos de todo el mundo sigan esta gran celebración del deporte.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Trophy className="logo-icon" />
              <span>Fútbol7 ES</span>
            </div>
            <p>&copy; 2025 Campeonato Mundial de Fútbol 7. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
