import { useMemo, useState } from "react";
import { HeroList } from "../model/HeroList";
import { IonSearchbar } from "@ionic/react";
import { IonAccordion, IonAccordionGroup, IonItem, IonLabel, IonList } from '@ionic/react';
const HeroDashboard = ({ registry }: { registry: HeroList }) => {
  const [filterText, setFilterText] = useState('');
  
  // Реактивне відфільтроване представлення
  const filteredHeroes = useMemo(() => {
    return registry.filterBySkill(filterText);
  }, [registry, filterText]);

  return (
    <div className="ion-padding">
      <IonSearchbar 
        placeholder="Пошук за вмінням..." 
        onIonInput={(e) => setFilterText(e.detail.value!)} 
      />

      <IonAccordionGroup>
        {filteredHeroes.map((hero, i) => (
          <IonAccordion key={i} value={hero.name}>
            <IonItem slot="header" color="light">
              <IonLabel><strong>{hero.name}</strong></IonLabel>
            </IonItem>
            <div slot="content" className="ion-padding">
              <IonList>
                {hero.skills.map((s, si) => (
                  <IonItem key={si}>{s}</IonItem>
                ))}
              </IonList>
            </div>
          </IonAccordion>
        ))}
      </IonAccordionGroup>
    </div>
  );
};
export default HeroDashboard;