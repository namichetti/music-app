import React, {useState,useEffect} from 'react'
import { createBand,getBandById,updateBand } from '../services/BandService'
import { useNavigate, useParams } from 'react-router-dom'

const BandComponent = () => {

  const [name, setName] = useState('')
  const [genre, setGenre] = useState('')
  const {id} = useParams() 

  const [errors, setErrors] = useState({
    name: '',
    genre:''

  })

  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      getBandById(id).then((response) => {
        setName(response.data.name);
        setGenre(response.data.genre);
      }).catch((error) => {
        console.error('Error fetching band:', error);
      });
    }
  }, [id]);

  function saveOrUpdateBand(event) {
    event.preventDefault()

    if(validateForma()){

      const band = {name, genre}
      console.log(band)

      if (id) {
        updateBand(id, band).then((response) => {
          console.log('Band updated successfully', response.data);
          navigate('/bands');
        }).catch((error) => {
          console.error('Error updating band:', error);
        })
      }else {
        createBand(band).then((response) => {
        console.log('Band added successfully', response.data) 
        navigate('/bands')
      }).catch((error) => {
        console.error('Error adding band:', error);
      })
    }
  }

  function validateForm() {
    let formIsValid = true;
    const newErrors = {... errors};

    if (name.trim()) {
      newErrors.name = '';
    } else {
      newErrors.name = 'Name is required';
      formIsValid = false;
    }

    if (genre.trim()) {
      newErrors.genre = '';
    } else {
      newErrors.genre = 'Genre is required';
      formIsValid = false;
    }

    setErrors(newErrors);
    return formIsValid;
  }

  function pageTitle() {
    if (id) {
      return <h2 className='text-center'>Update Band</h2>
    } else {
      return <h2 className='text-center'>Add Band</h2>
    }

  return (
    <div className='container'>
      <div className='row'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
          {
            pageTitle()
          }
          <div className='card-body'>
            <form>
              <div className='form-group mb-2'>
                <label className='form-label' htmlFor='name'>Name</label>
                <input
                  type='text'
                  placeholder='Enter name of the band'
                  className={'form-control' + (errors.name ? ' is-invalid' : '')}
                  name='name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <div className='invalid-feedback'>{errors.name}</div>}
              </div>
              <div className='form-group mb-2'>
                <label className='form-label' htmlFor='genre'>Genre</label>
                <input
                  type='text'
                  placeholder='Enter genre of the band'
                  className={'form-control' + (errors.genre ? ' is-invalid' : '')}
                  name='genre'
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                />
                {errors.genre && <div className='invalid-feedback'>{errors.genre}</div>}
              </div>
              <button className='btn btn-success' onClick={saveOrUpdateBand}>Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
  }}

export default BandComponent