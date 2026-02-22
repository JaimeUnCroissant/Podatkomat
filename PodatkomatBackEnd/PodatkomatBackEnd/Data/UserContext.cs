using Microsoft.EntityFrameworkCore;
using PodatkomatBackEnd.Models;

namespace PodatkomatBackEnd.Data
{
    public class UserContext:DbContext
    {
        public DbSet<User> users {  get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            string connectionString = @"Server=localhost\SQLEXPRESS01;Database=Podatkomat;User Id=admin;Password=admin;TrustServerCertificate=True";

            optionsBuilder.UseSqlServer(connectionString);
        }
    }
}
