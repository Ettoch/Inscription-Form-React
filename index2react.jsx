import React from "react";
import './index.css'
function InscriptionForm(){
    return(
        <>
            <header>
                <h2 id="titre"> Inscreption Form</h2>
                <div class="dropdown">
                    <button>Menu</button>
                    <div class="content">
                        <a href="">About Me</a>
                        <a href="">FAQ</a>
                    </div>

                </div>
                <nav class="navbar">
                    <ul>
                        <li><a href="">Home </a></li>
                        <li><a href="">Products </a></li>
                        <li><a href="">Categorie </a></li>
                        <li><a href="">Contact Us</a></li>
                        
                    </ul>

                </nav>
            </header>
            <main id="insc">
                <br /><form action="index.php" method="POST" enctype="multipart/form-data" >
                    <label   className="labels"  htmlFor="username" >Username:</label>
                    <input type="text" id="username" placeholder="Enter username" minLength="6" maxLength="15" required />
                
                    <br /><label  className="labels" htmlFor="password">Password:</label>
                    <input type="password" id="password" placeholder="Enter password"  required />

                    <br /><label  className="labels" htmlFor="email">Email :</label>
                    <input type="email" id="email" placeholder="xxxxxxx@gmaail.com" />
                
                    <br /><label  className="labels" htmlFor="phone"> Phone:</label>
                    <input type="tel" id="phone" placeholder="XX-XX-XX-XX" minLength="8" maxLength="8" pattern="[0-9]+" />

                    <br /><label  class="birth" for="bday">Birthdate:</label>
                    <input type="date" id="bday" />


                    <br /><label  class="gender" for="gender" >Gender:</label>

                    <label  className="mr" htmlFor="Mr"> Mr.</label>
                    <input type="radio" id="Mr" value="Mr" name="gender" />

                    
                    <label  className="mrs" htmlFor="Mrs">Mrs.</label>
                    <input type="radio" id="Mrs" value="Mrs" name="gender"/>

                    <label  className="unkown" htmlFor="ll">Unknown</label>
                    <input type="radio" id="ll" value="ll" name="gender" />

                    <br /><label  className="qt" htmlFor="qt">Quantity:</label>
                    <input type="number" id="qt" min="0" max="99"/>
                
                    <br /><label  className="payment1" htmlFor="payment"> Payment</label>
                    <select id="payment">
                    <option className="labels" value="visa">visa</option>
                    <option  className="labels" value="mastercard">Mastercard</option>
                    </select> <br />

                    <br /><label  className="subs" htmlFor="subscribe">Subscribe:</label>
                    <input type="checkbox" id="subscribe"/>

                    <br /><label  className="file" htmlFor="file">     File:</label>
                    <input type="file" id="file" accept="image/png , image/jpeg"/><br />

                    <br/><button className="botton" type="submit">Submit</button><br />
                    <br/><button className="botton" type="reset">Reset</button>
                </form>
                <br /><br />
                <div className="pagination">
                    <a href="" >{'<'}</a>
                    <a href="" className="active">1</a>
                    <a href="">2</a>
                    <a href="">3</a>
                    <a href="">4</a>
                    <a href="">5</a>
                    <a href="">{'>'}</a>
                </div>
            </main>
        
        
        
        
        </>
    );
}
export default InscriptionForm;