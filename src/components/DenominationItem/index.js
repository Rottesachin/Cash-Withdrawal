import './index.css'
import {Component} from 'react'

class DenominationItem extends Component {
  render() {
    const {value, deductAmount} = this.props
    const handleClick = () => {
      deductAmount(value)
    }
    return (
      <button className="button" onClick={handleClick}>
        {value}
      </button>
    )
  }
}

export default DenominationItem
