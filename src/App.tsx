import AgeInfo from "./assets/components/AgeInfo/AgeInfo";
import Counter from "./assets/components/Counter/Counter";
import DogCard from "./assets/components/DogCard/DogCard";
import Goodbye from "./assets/components/Goodbye/Goodbye";
import Greeting from "./assets/components/Greeting/Greeting";
import PersonalGreeting from "./assets/components/PersonalGreeting/PersonalGreeting";
import ProfileCard from "./assets/components/ProfileCard/ProfileCard";
import SpaceMissionForm from "./assets/components/SpaceMissionForm/SpaceMissionForm";


function App() {
  return (
    <>
      <h1>🌠 Welcome to the Galactic Interface</h1>
      <p>Hello, React!</p>

      <section>
        <PersonalGreeting />
        <Counter />
      </section>

      <section>
        <Greeting />
        <Greeting />
        <DogCard />
      </section>

      <section>
        <Goodbye name={'User'} />
        <Goodbye name={'User2'} />
        <AgeInfo age={25} name={'Alex'} />
      </section>

      <section>
        <ProfileCard
          avatar={
            'https://cdn.iconscout.com/icon/free/png-512/avatar-375-456327.png'
          }
          name="Joni"
          description="USER_DESCRIPTION..."
        />
      </section>

      <section>
        <SpaceMissionForm />
      </section>
    </>
  );
}

export default App;

