import { useEffect, useState } from 'react';
import axios from 'axios';
import NoticeList from './NoticeList';
import NewNotice from './NewNotice';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

const HINGLISH_NOTICES = {
  1: [
    {
      title: 'Paani Supply Band Rahegi',
      body: 'Block A mein kal subah 10 baje se 12 baje tak overhead tank ki safai ki wajah se paani supply band rahegi.',
    },
    {
      title: 'Lift Maintenance Notice',
      body: 'Block A ki passenger lift aaj shaam 4 baje se 6 baje tak servicing ke liye band rahegi. Kripya seedhiyon ka upyog karein.',
    },
    {
      title: 'Parking Rules Reminder',
      body: 'Sabhi Block A members se anurodh hai ki apni gaadi aur bike sirf assigned parking slot mein hi park karein.',
    },
    {
      title: 'Kachra Collection Timing',
      body: 'Geela aur sookha kachra alag-alag dustbin mein rakhein. Block A mein safai gaadi roz subah 8 baje aayegi.',
    },
    {
      title: 'Monthly Society Meeting',
      body: 'Iss Sunday subah 11 baje clubhouse mein Block A ki zaroori meeting rakhi gayi hai. Sabhi residents ki upasthiti aavashyak hai.',
    },
    {
      title: 'CCTV Camera Installation',
      body: 'Block A ke entrance gate aur parking area mein naye CCTV cameras lagaye gaye hain. Kripya camera ke aas-paas samaan na rakhein.',
    },
    {
      title: 'Maintenance Bill Last Date',
      body: 'Iss mahine ka society maintenance bill jama karne ki last date 10 tarikh hai. Late fee se bachne ke liye samay par payment karein.',
    },
    {
      title: 'Visitor Entry Pass Zaroori',
      body: 'Security ke liye Block A mein aane wale sabhi visitors aur delivery staff ki entry main gate register mein karwana zaroori hai.',
    },
  ],
  2: [
    {
      title: 'Generator Testing Alert',
      body: 'Block B mein kal dopahar 2 baje se 2:30 baje tak backup generator ki testing hogi. Iss dauran 5 minute ke liye light ja sakti hai.',
    },
    {
      title: 'Terrace Access Timing',
      body: 'Block B ki chhat (terrace) sirf subah 6 se 9 baje aur shaam 5 se 8 baje tak khuli rahegi. Raat ko gate band rahega.',
    },
    {
      title: 'Pest Control Drive',
      body: 'Aane wale Saturday ko Block B ke sabhi floors aur drainage area mein pest control kiya jayega. Balcony ke darwaze band rakhein.',
    },
    {
      title: 'Courier Aur Parcel Desk',
      body: 'Block B ke residents ke sabhi parcels security cabin mein rakhe jayenge. Kripya apna parcel shaam 7 baje se pehle collect kar lein.',
    },
    {
      title: 'Corridor Saf Rakhein',
      body: 'Block B ki gallery aur seedhiyon ke paas joote, cycle ya purana samaan na rakhein taaki emergency mein rasta saaf rahe.',
    },
    {
      title: 'EV Charging Point Update',
      body: 'Block B basement parking mein 2 naye electric vehicle charging points shuru kar diye gaye hain. Booking ke liye office mein milein.',
    },
    {
      title: 'Noisy Work Timing Rule',
      body: 'Block B mein renovation ya drilling ka kaam sirf subah 10 baje se shaam 6 baje tak hi allow hai. Dopahar 2 se 4 baje tak shanti rakhein.',
    },
    {
      title: 'Rainwater Pipe Repair',
      body: 'Block B ke east side mein rainwater pipe ki repair chal rahi hai. Kripya neeche wale passage mein chalte waqt savdhani rakhein.',
    },
  ],
  3: [
    {
      title: 'Water Tank Cleaning Alert',
      body: 'Block C ka underground water tank parso saaf kiya jayega. Kripya subah hi zaroori paani bhar kar rakh lein.',
    },
    {
      title: 'Staircase Light Repair',
      body: 'Block C ke 2nd aur 4th floor ki staircase LED lights badli ja rahi hain. Kaam aaj shaam tak poora ho jayega.',
    },
    {
      title: 'Guest Parking Permission',
      body: 'Block C mein mehmano ki gaadi raat bhar park karne ke liye security desk se pehle temporary parking pass lena zaroori hai.',
    },
    {
      title: 'Garden Bench Painting',
      body: 'Block C ke samne garden benches par naya paint kiya ja raha hai. Kripya 2 din tak benches ka istemal na karein.',
    },
    {
      title: 'Fire Safety Drill',
      body: 'Block C ke residents ke liye iss Friday shaam 5 baje fire safety mock drill rakhi gayi hai. Ground floor lobby mein jama hon.',
    },
    {
      title: 'Intercom System Check',
      body: 'Block C ke sabhi flats mein intercom line check ki jayegi. Agar aapke flat ka intercom band hai to office register mein note karwayein.',
    },
    {
      title: 'Stray Dog Feeding Spot',
      body: 'Block C mein gate ke andar khana na daalein. Kripaya society ke fixed corner spot ka hi upyog karein taaki safai bani rahe.',
    },
    {
      title: 'Winter Timing Update',
      body: 'Block C ka back gate ab shaam 8 baje band ho jayega. Raat 8 baje ke baad aane-jaane ke liye sirf main entrance gate khula rahega.',
    },
  ],
};

function App() {
  const [notices, setNotices] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(1);
  const [retryCount, setRetryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function fetchNotices() {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(POSTS_URL, {
          params: {
            userId: selectedBlock,
            _limit: 8,
          },
        });

        if (!isCancelled) {
          const blockTemplates =
            HINGLISH_NOTICES[selectedBlock] || HINGLISH_NOTICES[1];

          const hinglishNotices = response.data.map((post, index) => {
            const template = blockTemplates[index % blockTemplates.length];
            return {
              ...post,
              title: template.title,
              body: template.body,
            };
          });

          setNotices(hinglishNotices);
        }
      } catch (error) {
        if (!isCancelled) {
          if (error.response) {
            setError(`Server problem (code ${error.response.status})`);
          } else {
            setError('No internet connection');
          }
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchNotices();

    return () => {
      isCancelled = true;
    };
  }, [selectedBlock, retryCount]);

  function handleNoticeAdded(newNotice) {
    setNotices((prevNotices) => [newNotice, ...prevNotices]);
  }

  function handleBlockChange(event) {
    setSelectedBlock(Number(event.target.value));
  }

  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '20px' }}>
      <h1>Society Notice Board</h1>

      <NewNotice onNoticeAdded={handleNoticeAdded} />

      <div style={{ marginBottom: '12px' }}>
        <label htmlFor="block-select">
          <strong>Block: </strong>
        </label>
        <select
          id="block-select"
          value={selectedBlock}
          onChange={handleBlockChange}
        >
          <option value={1}>Block A</option>
          <option value={2}>Block B</option>
          <option value={3}>Block C</option>
        </select>
      </div>

      {loading ? (
        <p>Loading notices...</p>
      ) : error ? (
        <div
          style={{
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #f87171',
            borderRadius: '6px',
            padding: '12px',
            marginBottom: '12px',
          }}
        >
          <p style={{ margin: '0 0 6px 0', fontWeight: 'bold' }}>
            Could not load notices. Check your internet.
          </p>
          <p style={{ margin: '0 0 10px 0' }}>{error}</p>
          <button type="button" onClick={handleRetry}>
            Try again
          </button>
        </div>
      ) : (
        <>
          <p>
            <strong>Showing {notices.length} notices</strong>
          </p>
          <NoticeList notices={notices} />
        </>
      )}
    </div>
  );
}

export default App;