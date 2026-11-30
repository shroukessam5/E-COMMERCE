import img from '../../assets/images/error404.jpeg'
export default function Notfound() {
  return (
    <div className="text-center my-3">
      <img src={img} alt="notFound" className="w-50"/>
    </div>
  )
}
