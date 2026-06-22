import {Component} from 'react'
import './index.css'
import DenominationItem from '../DenominationItem'
class CashWithdrawal extends Component {
  state = {balance: 2000}
  onDenomination = value => {
    this.setState(prevState => ({
      balance: prevState.balance - value,
    }))
  }
  render() {
    const {balance} = this.state
    return (
      <div className="container">
        <div className="card-container">
          <div className="Ar-row">
            <p className="status">S</p>
            <h1 className="heading">Sarah williams</h1>
          </div>
          <div className="Ar1-row">
            <p className="para">Your balance</p>
            <div className="Ar-col">
              <p className="paraw">{balance}</p>
              <p className="para">In Rupees</p>
            </div>
          </div>
          <p className="paraw">Withdraw</p>
          <p className="para">CHOOSE SUM (IN RUPEES)</p>

          <ul data-testid="denominationsList" className="buttons-container">
            {this.props.denominationsList.map(each => (
              <li key={each.id} className="list-none">
                <DenominationItem
                  value={each.value}
                  deductAmount={this.onDenomination}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default CashWithdrawal
