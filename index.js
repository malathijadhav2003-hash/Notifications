const Notification = props => {
  //  Write your code here.
  const {className, text, iconUrl} = props
  return (
    <div className={`Notification ${className}`}>
      <img src={iconUrl} className='icon' alt='icon' />
      <p className='message'> {text} </p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='bg-container'>
    <h1 className='heading'>Notification</h1>
    <div className='notifications-container'>
      <Notification
        text='Primary Message'
        className='primary'
        iconUrl='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
      />
      <Notification
        text='Success Message'
        className='success'
        iconUrl='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
      />
      <Notification
        text='Warning Message'
        className='warning'
        iconUrl='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
      />
      <Notification
        text='Error Message'
        className='error'
        iconUrl='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
