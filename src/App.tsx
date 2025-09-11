import './App.css';
import Greeting from './assets/components/Greeting/Greeting';
import Goodbye from './assets/components/Goodbye/Goodbye';
import AgeInfo from './assets/components/AgeInfo/AgeInfo';
import DogCard from './assets/components/DogCard/DogCard';
import ProfileCard from './assets/components/ProfileCard/ProfileCard.tsx';
import Counter from './assets/components/Counter/Counter.tsx';
import PersonalGreeting from './assets/components/PersonalGreeting/PersonalGreeting.tsx';

function App() {
  return (
    <>
      <p>Hello, React!</p>
      <PersonalGreeting />
      <Counter />
      <Greeting />
      <Greeting />
      <DogCard />

      <Goodbye name={'User'} />
      <Goodbye name={'User2'} />

      <AgeInfo age={25} name={'Alex'} />
      <ProfileCard
        avatar={
          'https://cdn.iconscout.com/icon/free/png-512/avatar-375-456327.png'
        }
        name="Joni"
        description="USER_DESCRIPTION..."
      />
    </>
  );
}

export default App;
