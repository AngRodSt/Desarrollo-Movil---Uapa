import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonAvatar,
  IonIcon,
  IonChip,
  IonLabel,
} from "@ionic/react";
import {
  mailOutline,
  callOutline,
  locationOutline,
  briefcaseOutline,
} from "ionicons/icons";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonTitle>Perfil de Usuario</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Perfil de Usuario</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonGrid>
          {/* Sección del Avatar y Nombre */}
          <IonRow className="ion-justify-content-center ion-margin-top">
            <IonCol size="12" sizeMd="10" sizeLg="8">
              <IonCard className="profile-header-card">
                <IonCardContent className="ion-text-center">
                  <IonAvatar className="profile-avatar">
                    <img
                      alt="Foto de perfil"
                      src="https://ionicframework.com/docs/img/demos/avatar.svg"
                    />
                  </IonAvatar>
                  <h2 className="profile-name">Juan Pérez González</h2>
                  <p className="profile-role">Desarrollador Full Stack</p>
                  <div className="profile-chips">
                    <IonChip color="dark">
                      <IonLabel>React</IonLabel>
                    </IonChip>
                    <IonChip color="medium">
                      <IonLabel>Ionic</IonLabel>
                    </IonChip>
                    <IonChip color="dark">
                      <IonLabel>TypeScript</IonLabel>
                    </IonChip>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>

          {/* Sección de Información de Contacto */}
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeMd="10" sizeLg="8">
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle>Información de Contacto</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonGrid>
                    <IonRow>
                      <IonCol size="12" sizeSm="6">
                        <div className="contact-item">
                          <IonIcon
                            icon={mailOutline}
                            className="contact-icon"
                          />
                          <div>
                            <p className="contact-label">Email</p>
                            <p className="contact-value">
                              juan.perez@email.com
                            </p>
                          </div>
                        </div>
                      </IonCol>
                      <IonCol size="12" sizeSm="6">
                        <div className="contact-item">
                          <IonIcon
                            icon={callOutline}
                            className="contact-icon"
                          />
                          <div>
                            <p className="contact-label">Teléfono</p>
                            <p className="contact-value">+52 123 456 7890</p>
                          </div>
                        </div>
                      </IonCol>
                    </IonRow>
                    <IonRow>
                      <IonCol size="12" sizeSm="6">
                        <div className="contact-item">
                          <IonIcon
                            icon={locationOutline}
                            className="contact-icon"
                          />
                          <div>
                            <p className="contact-label">Ubicación</p>
                            <p className="contact-value">
                              Ciudad de México, México
                            </p>
                          </div>
                        </div>
                      </IonCol>
                      <IonCol size="12" sizeSm="6">
                        <div className="contact-item">
                          <IonIcon
                            icon={briefcaseOutline}
                            className="contact-icon"
                          />
                          <div>
                            <p className="contact-label">Experiencia</p>
                            <p className="contact-value">5 años</p>
                          </div>
                        </div>
                      </IonCol>
                    </IonRow>
                  </IonGrid>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>

          {/* Sección de Sobre Mí y Habilidades */}
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeMd="5" sizeLg="4">
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle>Sobre Mí</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <p>
                    Desarrollador apasionado por crear aplicaciones móviles
                    innovadoras y experiencias de usuario excepcionales.
                    Especializado en tecnologías web modernas y desarrollo
                    cross-platform.
                  </p>
                </IonCardContent>
              </IonCard>
            </IonCol>
            <IonCol size="12" sizeMd="5" sizeLg="4">
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle>Habilidades</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <ul className="skills-list">
                    <li>React & React Native</li>
                    <li>Ionic Framework</li>
                    <li>TypeScript / JavaScript</li>
                    <li>Node.js & Express</li>
                    <li>HTML5 & CSS3/SCSS</li>
                    <li>Git & GitHub</li>
                  </ul>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>

          {/* Sección de Proyectos */}
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeMd="10" sizeLg="8">
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle>Proyectos Destacados</IonCardTitle>
                  <IonCardSubtitle>Mis trabajos más recientes</IonCardSubtitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonGrid>
                    <IonRow>
                      <IonCol size="12" sizeSm="6" sizeMd="4">
                        <div className="project-card">
                          <h3>App E-Commerce</h3>
                          <p>
                            Aplicación móvil para compras online con React
                            Native
                          </p>
                        </div>
                      </IonCol>
                      <IonCol size="12" sizeSm="6" sizeMd="4">
                        <div className="project-card">
                          <h3>Dashboard Analytics</h3>
                          <p>Panel de control con gráficos en tiempo real</p>
                        </div>
                      </IonCol>
                      <IonCol size="12" sizeSm="6" sizeMd="4">
                        <div className="project-card">
                          <h3>Task Manager</h3>
                          <p>Gestor de tareas colaborativo con Ionic</p>
                        </div>
                      </IonCol>
                    </IonRow>
                  </IonGrid>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Home;
