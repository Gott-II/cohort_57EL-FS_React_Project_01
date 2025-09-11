interface Props {
  // Define the Props interface
  age: number;
  name: string; // Optional prop
}

function AgeInfo({ age, name }: Props) {
  // const name = "User"; // Example variable, can be used if needed

  return (
    <div>
      I'm {age} years old and my name is {name}!
    </div>
  );
}

export default AgeInfo;
