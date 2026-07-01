import React, {useEffect, useState} from 'react'
import { listBands } from '../services/BandService'
import { useNavigate } from 'react-router-dom'

const ListBandComponent = () => {
  const [bands, setBands] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getAllBands()
  }, []);

  function addNewBand() {
    navigate('/band/new');
  }

  function updateBand(id) {
    navigate(`/edit-band/${id}`);
  }
  
  function getAllBands() {
    listBands().then((response) => {
      setBands(response.data);
    }).catch((error) => {
      console.error('Error fetching bands:', error);
    });
  }

  function removeBand(id) {
    deleteBand(id).then(() => {
      listBands().then((response) => {
        getAllBands();
      }).catch((error) => {
        console.error('Error fetching bands:', error);
      });
    });
  }

  return (
    <div className='container'>
        <h1 className='text-center'>List of Bands</h1>
        <button className='btn btn-primary mb-3' onClick={addNewBand}>Add New Band</button>
        <table className='table table-bordered table-striped'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Genre</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {bands.map((band) => (
                    <tr key={band.id}>
                        <td>{band.id}</td>
                        <td>{band.name}</td>
                        <td>{band.genre}</td>
                        <td>
                            <button className='btn btn-info' onClick={()=> updateBand(band.id)}>Edit</button>
                            <button className='btn btn-danger' onClick={()=> removeBand(band.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default ListBandComponent


