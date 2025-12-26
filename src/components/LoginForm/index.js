import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import {
  LoginContainer,
  LoginCard,
  ImageContainer,
  LoginImage,
  FormContainer,
  MainHeading,
  InputContainer,
  InputLabel,
  InputField,
  LoginButton,
  ErrorMessage,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    userId: '',
    pin: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUserId = event => {
    this.setState({userId: event.target.value})
  }

  onChangePin = event => {
    this.setState({pin: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    // console.log(this.props)
    const {history} = this.props
    // console.log(history)
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {userId, pin} = this.state
    const userDetails = {user_id: userId, pin}
    const url = 'https://apis.ccbp.in/ebank/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    // console.log(response)
    const data = await response.json()
    // console.log(data)
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {userId, pin, showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <LoginContainer>
        <LoginCard>
          <ImageContainer>
            <LoginImage
              src="https://assets.ccbp.in/frontend/react-js/ebank-login-img.png"
              alt="website login"
            />
          </ImageContainer>
          <FormContainer onSubmit={this.submitForm}>
            <MainHeading>Welcome Back!</MainHeading>
            <InputContainer>
              <InputLabel htmlFor="userId">User ID</InputLabel>
              <InputField
                type="text"
                id="userId"
                placeholder="Enter User ID"
                value={userId}
                onChange={this.onChangeUserId}
              />
            </InputContainer>
            <InputContainer>
              <InputLabel htmlFor="pin">PIN</InputLabel>
              <InputField
                type="password"
                id="pin"
                placeholder="Enter PIN"
                value={pin}
                onChange={this.onChangePin}
              />
            </InputContainer>
            <LoginButton type="submit">Login</LoginButton>
            {showSubmitError && <ErrorMessage>*{errorMsg}</ErrorMessage>}
          </FormContainer>
        </LoginCard>
      </LoginContainer>
    )
  }
}

export default LoginForm
