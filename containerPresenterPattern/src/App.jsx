import AutoFocusInput from "./controled-uncontroled/AutoFocusInput"
import Counter from "./controled-uncontroled/Counter"
import CounterWithRef from "./controled-uncontroled/CounterWithRef"

function App() {
  return (
    <div>
      {/* <UserProfileContainer userId={1}/> */}
      <Counter/>
      <AutoFocusInput/>
      <CounterWithRef/>
    </div>
  )
}

export default App
