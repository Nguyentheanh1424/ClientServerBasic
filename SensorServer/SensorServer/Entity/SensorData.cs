namespace SensorServer.Entity
{
    public class SensorData
    {
        public int Id { get; set; }
        public string? Temperature { get; set; }
        public string? Humidity { get; set; }
        public DateTime Timestamp { get; set; }
    }
}
