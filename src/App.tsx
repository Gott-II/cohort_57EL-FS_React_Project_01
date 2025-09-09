import './App.css';
import Greeting from './assets/components/Greeting/Greeting';
import Goodbye from './assets/components/Goodbye/Goodbye';
import AgeInfo from './assets/components/AgeInfo/AgeInfo';

function App() {
  return (
    <>
      <p>Hello, React!</p>
      <Greeting />
      <Greeting />
      <Greeting />

      <Goodbye name={"User"} />
      <Goodbye name={"User2"}/>

      <AgeInfo age={25} name={"Alex"}/>
    </>
  );
}

export default App;
