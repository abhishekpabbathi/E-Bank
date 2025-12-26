import {Component} from 'react'
import Cookies from 'js-cookie'

import {
  HomeContainer,
  Header,
  Logo,
  LogoutButton,
  MainContent,
  Title,
  CardImage,
} from './styledComponents'

class Home extends Component {
  onClickLogout = () => {
    const {history} = this.props
    // console.log(history)
    Cookies.remove('jwt_token')
    history.replace('/ebank/login')
  }

  render() {
    return (
      <HomeContainer>
        <Header>
          <Logo
            src="https://assets.ccbp.in/frontend/react-js/ebank-logo-img.png"
            alt="website logo"
          />
          <LogoutButton type="button" onClick={this.onClickLogout}>
            Logout
          </LogoutButton>
        </Header>
        <MainContent>
          <Title>Your Flexibility, Our Excellence</Title>
          <CardImage
            src="https://assets.ccbp.in/frontend/react-js/ebank-digital-card-img.png"
            alt="digital card"
          />
        </MainContent>
      </HomeContainer>
    )
  }
}

export default Home
