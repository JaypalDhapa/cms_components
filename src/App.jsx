import DangerAlert from "./components/DangerAlert/DangerAlert";
import ErrorAlert from "./components/errorAlert/ErrorAlert";
import InfoAlert from "./components/infoAlert/InfoAlert";
import SuccessAlert from "./components/successAlert/SuccessAlert";
import WarningAlert from "./components/warningAlert/WarningAlert";

import { Tabs } from "./components/tabs/Tabs";
import { Tab } from "./components/tabs/Tab";
import { Steps } from "./components/steps/Steps";
import { Step } from "./components/steps/Step";
import { Divider } from "./components/divider/Divider";
import { Highlight } from "./components/Highlight/Highlight";
import HighlightCard from "./components/highlightCard/HighlightCard";
import { Button } from "./components/Button/Button";

const App = () => {
  return (
    <div className="container">
 <HighlightCard title={`Important`} type="info">
  <h1>learn c++</h1>
  <p>C++ is a popular programming language.</p>

  <p>C++ is used to create computer programs, and is one of the most used language in game development.</p>
<Steps>
  <Step title="frst step">
  we will start from 0
  </Step>
</Steps>
  <Button>Satrt C++</Button>
 </HighlightCard>

<br />
<br />
 <DangerAlert>
  <span>Warning</span>
  <br />
  <br />
  hello everyone int this video we wil talk abote something that compley
  <br />
  hello everyone int this video we wil talk abote something that compley
  hello everyone int this video we wil talk abote something that compley
 </DangerAlert>

<Tabs>
  <Tab label="tab 1"> hello this is tab</Tab>
  <Tab label="tab 1"> hello this is tab</Tab>
  <Tab label="tab 1"> hello this is tab</Tab>
</Tabs>

    </div>
  );
};

export default App;
