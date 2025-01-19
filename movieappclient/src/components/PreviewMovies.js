import {Col, Card} from 'react-bootstrap';
import {Link} from 'react-router-dom';

export default function PreviewMovies(props){

	const {data} =props;

	const {_id, name, description, price} = data;

	return(
		<Col className = "col-2">
		    {/*Adding the class cardHighlight for min-height*/}
		    <Card className="cardHighlight">
		        <Card.Body>
		            <Card.Title className="text-center">
		                <Link to = {`/courses/${_id}`}>{name}</Link>
		            </Card.Title>
		            <Card.Text>{description}</Card.Text>
		                    
		        </Card.Body>
		        <Card.Footer>
		            <h5 className="text-center">{price}</h5>
		            <Link className="btn btn-primary d-block" to = {`/courses/${_id}`}>Details</Link>
		        </Card.Footer>
		    </Card>
		</Col>
		)
}