import { render, screen } from "@testing-library/react"

describe('exemple', () => {
  it(' dev passa', () => {
    render(<div>test</div>)

    expect(screen.getByText('test')).toBeInTheDocument()
  })
})