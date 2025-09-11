interface Props {
  // Define the Props interface
  name: string;
}

function Goodbye({ name }: Props) {
  // const name = "User"; // Example variable, can be used if needed

  return <p>It was nice to see you ,{name}!</p>;
}
export default Goodbye;
