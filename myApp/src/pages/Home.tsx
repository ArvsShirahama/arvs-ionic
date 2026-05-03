import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { useEffect, useState } from 'react';
import ExploreContainer from '../components/ExploreContainer';
import { supabase } from '../lib/supabaseClient';
import './Home.css';

const Home: React.FC = () => {
  const [status, setStatus] = useState('Checking Supabase connection...');

  useEffect(() => {
    const checkConnection = async () => {
      const { error } = await supabase.auth.getSession();

      if (error) {
        setStatus(`Supabase error: ${error.message}`);
        return;
      }

      setStatus('Supabase is configured and reachable.');
    };

    void checkConnection();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Home</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList inset>
          <IonItem>
            <IonLabel>{status}</IonLabel>
          </IonItem>
        </IonList>
        <ExploreContainer />
      </IonContent>
    </IonPage>
  );
};

export default Home;
