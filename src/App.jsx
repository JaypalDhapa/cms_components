import DangerAlert from "./components/DangerAlert/DangerAlert";
import ErrorAlert from "./components/errorAlert/ErrorAlert";
import InfoAlert from "./components/infoAlert/InfoAlert";
import SuccessAlert from "./components/successAlert/SuccessAlert";
import WarningAlert from "./components/warningAlert/WarningAlert";
const App = () => {
  return (
    <div className="container">
      <InfoAlert>
        <span className="font-medium">
          Ensure that these requirements are met:
        </span>
        {/* <ul className="mt-2 list-disc list-outside space-y-1 ps-2.5">
        <li>At least 10 characters (and up to 100 characters)</li>
        <li>At least one lowercase character</li>
        <li>Inclusion of at least one special character, e.g., ! @ # ?</li>
      </ul> */}
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
        totam repudiandae iure numquam. Quos vero nulla, sed aut placeat unde
        eveniet similique accusamus iste incidunt inventore, voluptates,
        voluptatum totam dolorum. Eligendi fugiat quis, laboriosam libero
        cupiditate commodi tempora quia dicta incidunt veniam earum velit
        dolores! Esse dolorum ab, ratione cum, vero facilis placeat distinctio
        sed quae inventore perferendis optio ad.
        <DangerAlert>
          this is DangerAlert
        </DangerAlert>
      </InfoAlert>

      <SuccessAlert>
        <span className="font-medium">
          Ensure that these requirements are met:
        </span>
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
        totam repudiandae iure numquam. Quos vero nulla, sed aut placeat unde
        eveniet similique accusamus iste incidunt inventore, voluptates,
        voluptatum totam dolorum. Eligendi fugiat quis, laboriosam libero
        cupiditate commodi tempora quia dicta incidunt veniam earum velit
        dolores! Esse dolorum ab, ratione cum, vero facilis placeat distinctio
        sed quae inventore perferendis optio ad.
      </SuccessAlert>

      <WarningAlert>
        <span className="font-medium">
          Warning
        </span>
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
        totam repudiandae iure numquam. Quos vero nulla, sed aut placeat unde
        
      </WarningAlert>

      <DangerAlert>
      <span className="font-medium">
          Ensure that these requirements are met:
        </span>
        <br />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
        totam repudiandae iure numquam. Quos vero nulla, sed aut placeat unde
        eveniet similique accusamus iste incidunt inventore, voluptates,
        voluptatum totam dolorum. Eligendi fugiat quis, laboriosam libero
        cupiditate commodi tempora quia dicta incidunt veniam earum velit
        dolores! Esse dolorum ab, ratione cum, vero facilis placeat distinctio
        sed quae inventore perferendis optio ad.
      </DangerAlert>

      <ErrorAlert>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
        totam repudiandae iure numquam. Quos vero nulla, sed aut placeat unde
        eveniet similique accusamus iste incidunt inventore, voluptates,
        voluptatum totam dolorum. Eligendi fugiat quis, laboriosam libero
        cupiditate commodi tempora quia dicta incidunt veniam earum velit
        dolores! Esse dolorum ab, ratione cum, vero facilis placeat distinctio
        sed quae inventore perferendis optio ad.
      </ErrorAlert>
    </div>
  );
};

export default App;
