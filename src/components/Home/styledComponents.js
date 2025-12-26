import styled from 'styled-components'

export const HomeContainer = styled.div`
  background-color: #152850;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 50px;
`

export const Logo = styled.img`
  width: 120px;
`

export const LogoutButton = styled.button`
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #ffffff;
  padding: 8px 16px;
  cursor: pointer;
`

export const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
`

export const Title = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
`

export const CardImage = styled.img`
  width: 400px;
`
