import { useState } from "react";

export default function Header() {
  const [message, setMessage] = useState("Welcome!");

  const [isShown, setIsShown] = useState(false);

    function handleClick() {
        if (!isShown) {
            setMessage("This is an example of state being updated");
            setIsShown(true);
          
        } else {
                setMessage("Welcome!");
                setIsShown(false);
      }
  }

  return (
    <>
      <div>
        <h1>Demo on State & Props</h1>
      </div>
      <p>{message}</p>

      <button onClick={handleClick}>{!isShown ? "Show MOTD" : "Hide MOTD"}</button>

    </>
  );
}
