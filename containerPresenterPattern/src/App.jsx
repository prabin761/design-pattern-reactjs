import AutoFocusInput from "./controled-uncontroled/AutoFocusInput"
import Counter from "./controled-uncontroled/Counter"
import CounterWithRef from "./controled-uncontroled/CounterWithRef"
import FeedbackForm from "./controled-uncontroled/messy/FeedbackForm"

function App() {
  return (
    <div>
      {/* <UserProfileContainer userId={1}/> */}
      <Counter/>
      <AutoFocusInput/>
      <CounterWithRef/>
      <FeedbackForm/>
    </div>
  )
}

export default App
