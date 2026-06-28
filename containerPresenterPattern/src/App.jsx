import AutoFocusInput from "./controled-uncontroled/AutoFocusInput"
import ControlledForm from "./controled-uncontroled/controlled/ControlledForm"
import Counter from "./controled-uncontroled/Counter"
import CounterWithRef from "./controled-uncontroled/CounterWithRef"
import FeedbackForm from "./controled-uncontroled/messy/FeedbackForm"

function App() {
  return (
    <div>
      {/* <UserProfileContainer userId={1}/> */}
      {/* <Counter/> */}
      {/* <AutoFocusInput/> */}
      {/* <CounterWithRef/> */}
      {/* <FeedbackForm/> */}
      <ControlledForm />
    </div>
  )
}

export default App
