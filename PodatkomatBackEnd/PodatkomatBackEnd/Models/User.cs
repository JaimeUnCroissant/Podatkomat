using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PodatkomatBackEnd.Models
{
    public class User
    {
        [Key]

        public string id { get; set; }
        public string name { get; set; }
        public string surname { get; set; }
        public string email { get; set; }
        public string password { get; set; }
        public DateTime CreatedAt { get; set; }

        public bool PrivacyPolicyAccepted { get; set; }
    }
}
