import Card from '../components/Card';
import data from '../data/data';
function Home(){
 return(
  <div>
   <h2>Home Page</h2>
   {data.map(item=> (
    <Card key={item.id} title={item.title} description={item.description} image={item.image} />
   ))}
  </div>
 );
}
export default Home;