import logo from './logo.svg';
import './App.css';
import HydrationError from './TestComponents/hydrationError';

function App() {
  let list = [1,2,3,4,5];
  return (
    <div className="App">
      <HydrationError list = {list}/>
    </div>
  );
}

export default App;
