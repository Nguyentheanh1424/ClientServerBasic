using Microsoft.AspNetCore.Mvc;
using SensorServer.Entity;

namespace SensorServer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SensorInfoController : ControllerBase
    {
        private static readonly List<SensorData> data = new List<SensorData>
        {
            new SensorData { Id = 1, Temperature = "22.5", Humidity = "45%"},
            new SensorData { Id = 2, Temperature = "23.0", Humidity = "50%"},
            new SensorData { Id = 3, Temperature = "21.5", Humidity = "40%"},
            new SensorData { Id = 4, Temperature = "24.0", Humidity = "55%"}
        };

        [HttpGet("GetInfo")]
        public object GetInfoById([FromQuery] string id)
        {
            var result = data.FirstOrDefault(d => d.Id.ToString() == id);
            if (result == null)
            {
                return NotFound("Data not found");
            }

            result.Timestamp = DateTime.Now;

            return result;
        }

        [HttpGet("GetAllInfo")]
        public object GetAllInfo()
        {
            foreach (var item in data)
            {
                item.Timestamp = DateTime.Now;
            }
            return data;
        }
    }
}
