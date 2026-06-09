import RightCardContent from './RightCardContent'
const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 w-80 rounded-4xl overflow-hidden relative'>
      <img className='h-full overflow-hidden relative w-full'
        src={props.img}
        alt=""
      />
      <RightCardContent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default RightCard