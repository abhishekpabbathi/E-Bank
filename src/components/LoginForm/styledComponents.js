import styled from 'styled-components'

export const LoginContainer = styled.div`
  background-color: #152850;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Roboto';
`

export const LoginCard = styled.div`
  background-color: #e0eefe;
  display: flex;
  border-radius: 15px;
  overflow: hidden;
  height: 500px;
`

export const ImageContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e0eefe;
`

export const LoginImage = styled.img`
  width: 400px;
`

export const FormContainer = styled.form`
  background-color: #ffffff;
  padding: 50px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  border-top-left-radius: 30px;
  border-bottom-left-radius: 30px;
`

export const MainHeading = styled.h1`
  color: #183b56;
  font-size: 28px;
  margin-bottom: 30px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`

export const InputLabel = styled.label`
  color: #5a7184;
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 15px;
`

export const InputField = styled.input`
  height: 40px;
  width: 300px;
  padding: 8px;
  border: 1px solid #c3cad9;
  border-radius: 5px;
  outline: none;
`

export const LoginButton = styled.button`
  background-color: #1565d8;
  color: #ffffff;
  border: none;
  outline: none;
  cursor: pointer;
  padding: 10px;
  border-radius: 5px;
  font-weight: bold;
  margin-top: 10px;
`

export const ErrorMessage = styled.p`
  color: #ff0b37;
  font-size: 14px;
  margin-top: 10px;
`
