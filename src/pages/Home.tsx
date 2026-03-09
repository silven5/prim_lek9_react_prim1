import { IonCol, IonContent, IonGrid, IonHeader, IonPage, IonRow, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import HeroEditor from '../components/HeroEditor';
import { useState } from 'react';
import { HeroList } from '../model/HeroList';
import { Hero } from '../model/hero';
import HeroDashboard from '../components/HeroDashboard';

const Home: React.FC = () => {
  // Ініціалізуємо стан об'єктом вашої моделі
  const [registry, setRegistry] = useState(new HeroList());

  const handleSaveHero = (name: string, skills: string[]) => {
    // 1. Створюємо копію всього об'єкта реєстру.
    // Це важливо для React, щоб спрацював re-render.
    const newRegistry = Object.assign(new HeroList(), registry);
    
    // 2. Викликаємо ваш метод, який всередині робить [...this.heroes, hero]
    newRegistry.addHero(name, skills);
    
    // 3. Оновлюємо стан новим об'єктом (новий стан повертає нове посилання)
    setRegistry(newRegistry);
  };
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Реактивні форми</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
       <IonGrid>
          <IonRow>
            <IonCol sizeLg="6" sizeMd="12">
              <h2 className="ion-padding-horizontal">Створення (FormArray)</h2>
              <HeroEditor onSave={handleSaveHero} />
            </IonCol>
            
            <IonCol sizeLg="6" sizeMd="12">
              <h2 className="ion-padding-horizontal">Дашборд (Фільтрація)</h2>
              {/* Передаємо актуальний реєстр у компонент відображення */}
              <HeroDashboard registry={registry} />
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Home;
