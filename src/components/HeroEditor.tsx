import { IonButton, IonIcon, IonInput, IonItem, IonLabel } from '@ionic/react';
import { addOutline, saveOutline,trashOutline } from 'ionicons/icons';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
const HeroEditor = ({ onSave }: { onSave: (name:string,skills:string[]) => void }) => {
  // Реактивна форма побудована навколо спостережуваних потоків 
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { name: '', skills: [{ value: '' }] }
  });

  const { fields, append,remove } = useFieldArray({ control, name: "skills" });

  const onSubmit = (data: any) => {
    // Трансформуємо дані з форми у нашу модель Hero
    const skillList = data.skills.map((s: any) => s.value).filter((v: string) => v !== '');
     onSave(data.name, skillList);
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="ion-padding">
      <IonItem>
        <IonLabel position="stacked">Ім'я </IonLabel>
        <Controller
          control={control}
          name="name"
          render={({ field }) => <IonInput {...field} />}
        />
      </IonItem>

      <h3>Вміння </h3>
      {fields.map((field, index) => (
        <IonItem key={field.id}>
          <Controller
            control={control}
            name={`skills.${index}.value` as const}
            render={({ field }) => <IonInput {...field} placeholder="Назва вміння" />}
          />
          <IonButton 
            fill="clear" 
            color="danger" 
            slot="end" 
            onClick={() => remove(index)}
          >
            <IonIcon icon={trashOutline} />
          </IonButton>
        </IonItem>
      ))}

      <IonButton fill="clear" onClick={() => append({ value: '' })}>
        <IonIcon icon={addOutline} slot="start" /> Додати вміння
      </IonButton>
      <IonButton expand="block" type="submit">
        <IonIcon icon={saveOutline} slot="start" /> Зберегти Героя
      </IonButton>
    </form>
  );
};
export default HeroEditor;