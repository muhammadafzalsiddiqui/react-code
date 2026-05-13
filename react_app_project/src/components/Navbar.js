import { Link } from 'react-router-dom';

function Navbar(){
 return(
  <div style={{padding:'10px',background:'#282c34'}}>
   <Link to='/' style={{color:'white',marginRight:'15px'}}>Home</Link>
   <Link to='/about' style={{color:'white'}}>About</Link>
  </div>
 );
}
export default Navbar;