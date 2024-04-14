-- MySQL dump 10.13  Distrib 8.1.0, for Win64 (x86_64)
--
-- Host: localhost    Database: high-street-gym
-- ------------------------------------------------------
-- Server version	8.1.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activities`
--

DROP TABLE IF EXISTS `activities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `activities` (
  `activity_id` int NOT NULL AUTO_INCREMENT,
  `activity_name` varchar(120) NOT NULL,
  `activity_description` varchar(2000) NOT NULL,
  `activity_duration` int NOT NULL,
  PRIMARY KEY (`activity_id`),
  UNIQUE KEY `activity_id_UNIQUE` (`activity_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb3 COMMENT='					';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activities`
--

LOCK TABLES `activities` WRITE;
/*!40000 ALTER TABLE `activities` DISABLE KEYS */;
INSERT INTO `activities` VALUES (1,'Abs Blast','A quick, intense workout focused on the abdominal muscles.',30),(2,'BoxFit','Boxing fitness class focusing on technique, stamina, and strength.',60),(3,'Peak Cycle','Indoor cycling class simulating challenging terrains for an intense cardio workout.',50),(4,'Power HIIT','High-energy intervals with a mix of cardio and strength for a full-body workout.',30),(5,'Core Pilates','A pilates class aimed at strengthening the core with controlled movements.',45),(6,'Morning Flow Yoga','A gentle yoga session to start your day, focusing on breathing and slow movement.',60),(7,'Latin Dance Zumba','Energetic dance workout with Latin rhythms to get your heart pumping.',55);
/*!40000 ALTER TABLE `activities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `blog_post`
--

DROP TABLE IF EXISTS `blog_post`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `blog_post` (
  `post_id` int NOT NULL AUTO_INCREMENT,
  `post_datetime` datetime NOT NULL,
  `post_user_id` int NOT NULL,
  `post_title` varchar(80) NOT NULL,
  `post_content` varchar(2000) NOT NULL,
  PRIMARY KEY (`post_id`),
  UNIQUE KEY `post_id_UNIQUE` (`post_id`),
  KEY `fk_post_user_id_idx` (`post_user_id`),
  CONSTRAINT `fk_post_user_id` FOREIGN KEY (`post_user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blog_post`
--

LOCK TABLES `blog_post` WRITE;
/*!40000 ALTER TABLE `blog_post` DISABLE KEYS */;
INSERT INTO `blog_post` VALUES (1,'2024-04-27 12:03:33',23,'Lorem Ipsum','Sed ut perspiciatis, unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt, explicabo.'),(2,'2024-04-27 12:05:30',23,'Lorem Ipsum 2','Sed ut perspiciatis, unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt, explicabo.'),(4,'2024-04-30 13:23:26',1,'Manager Post','Post about something'),(5,'2024-04-30 13:59:32',23,'Hello','I am a member.'),(7,'2024-05-03 11:45:27',23,'Test','fsdfs'),(8,'2024-05-03 11:46:37',1,'Test','sgagadgd'),(11,'2024-05-03 11:48:09',23,'fsde','fafaf'),(12,'2024-05-03 11:49:36',23,'asdas','fasaf'),(14,'2024-05-03 20:50:49',4,'ll','dcfsdds');
/*!40000 ALTER TABLE `blog_post` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `booking_id` int NOT NULL AUTO_INCREMENT,
  `booking_created_time` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `booking_user_id` int NOT NULL,
  `booking_class_id` int NOT NULL,
  PRIMARY KEY (`booking_id`),
  UNIQUE KEY `booking_id_UNIQUE` (`booking_id`),
  KEY `fk_booking_user_id_idx` (`booking_user_id`),
  KEY `fk_booking_class_id_idx` (`booking_class_id`),
  CONSTRAINT `fk_booking_class_id` FOREIGN KEY (`booking_class_id`) REFERENCES `classes` (`class_id`),
  CONSTRAINT `fk_booking_user_id` FOREIGN KEY (`booking_user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES (2,'2024-04-30 03:40:50',1,235),(8,'2024-04-30 09:22:11',23,241),(9,'2024-04-30 09:22:27',23,208),(14,'2024-04-30 10:45:11',4,199),(15,'2024-04-30 23:05:19',25,191),(19,'2024-05-03 01:23:50',23,618),(20,'2024-05-03 01:27:28',23,626),(21,'2024-05-03 01:34:53',23,633),(22,'2024-05-03 01:35:11',23,633),(23,'2024-05-03 02:57:33',4,633),(24,'2024-05-03 04:07:56',4,214),(25,'2024-05-03 04:12:55',8,214),(26,'2024-05-03 04:15:34',9,214),(27,'2024-05-03 10:30:24',23,257),(28,'2024-05-03 10:39:37',4,627);
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `classes`
--

DROP TABLE IF EXISTS `classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `classes` (
  `class_id` int NOT NULL AUTO_INCREMENT,
  `class_date` date NOT NULL,
  `class_time` time NOT NULL,
  `class_location_id` int NOT NULL,
  `class_trainer_user_id` int NOT NULL,
  `class_level` enum('Beginner','Intermediate','Advanced') NOT NULL,
  `class_activity_id` int NOT NULL,
  PRIMARY KEY (`class_id`),
  UNIQUE KEY `class_id_UNIQUE` (`class_id`),
  UNIQUE KEY `idx_trainer_time` (`class_trainer_user_id`,`class_date`,`class_time`),
  KEY `fk_class_location_id_idx` (`class_location_id`),
  KEY `fk_class_trainer_user_id_idx` (`class_trainer_user_id`),
  KEY `fk_class_activity_id_idx` (`class_activity_id`),
  CONSTRAINT `fk_class_activity_id` FOREIGN KEY (`class_activity_id`) REFERENCES `activities` (`activity_id`),
  CONSTRAINT `fk_class_location_id` FOREIGN KEY (`class_location_id`) REFERENCES `location` (`location_id`),
  CONSTRAINT `fk_class_trainer_user_id` FOREIGN KEY (`class_trainer_user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=691 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `classes`
--

LOCK TABLES `classes` WRITE;
/*!40000 ALTER TABLE `classes` DISABLE KEYS */;
INSERT INTO `classes` VALUES (39,'2024-04-28','08:00:00',1,5,'Beginner',1),(42,'2024-04-28','12:30:00',1,6,'Beginner',1),(76,'2024-04-26','14:30:00',2,7,'Advanced',2),(82,'2024-04-27','16:30:00',2,9,'Advanced',2),(180,'2024-04-29','12:30:00',1,3,'Beginner',3),(183,'2024-04-29','17:00:00',1,4,'Beginner',3),(184,'2024-04-29','18:30:00',1,4,'Intermediate',4),(187,'2024-04-30','09:30:00',1,5,'Advanced',4),(188,'2024-04-30','11:00:00',1,6,'Beginner',5),(191,'2024-05-01','07:00:00',1,2,'Beginner',5),(196,'2024-05-01','14:30:00',1,3,'Advanced',6),(199,'2024-05-02','09:30:00',1,4,'Advanced',6),(200,'2024-05-02','11:00:00',1,5,'Beginner',7),(208,'2024-05-03','14:30:00',1,2,'Advanced',7),(211,'2024-05-04','12:00:00',1,3,'Advanced',1),(214,'2024-05-04','16:30:00',1,4,'Advanced',1),(218,'2024-05-05','12:30:00',1,6,'Beginner',2),(231,'2024-04-30','09:30:00',2,10,'Advanced',2),(235,'2024-05-01','07:00:00',2,7,'Beginner',3),(241,'2024-05-02','06:30:00',2,9,'Beginner',3),(245,'2024-05-02','12:30:00',2,10,'Intermediate',4),(247,'2024-05-03','07:00:00',2,11,'Beginner',5),(251,'2024-05-03','13:00:00',2,7,'Intermediate',1),(254,'2024-05-04','10:30:00',2,8,'Intermediate',2),(256,'2024-05-04','13:30:00',2,9,'Beginner',3),(257,'2024-05-04','15:00:00',2,9,'Intermediate',6),(258,'2024-05-04','16:30:00',2,9,'Advanced',7),(261,'2024-05-05','11:00:00',2,10,'Advanced',1),(262,'2024-05-05','12:30:00',2,11,'Beginner',2),(263,'2024-05-05','14:00:00',2,11,'Intermediate',6),(264,'2024-05-05','15:30:00',2,11,'Advanced',3),(266,'2024-05-06','09:30:00',1,2,'Intermediate',4),(272,'2024-05-06','18:30:00',1,4,'Intermediate',5),(279,'2024-05-08','07:00:00',1,2,'Beginner',1),(280,'2024-05-08','08:30:00',1,2,'Intermediate',5),(281,'2024-05-08','10:00:00',1,2,'Advanced',6),(282,'2024-05-08','11:30:00',1,3,'Beginner',7),(283,'2024-05-08','13:00:00',1,3,'Intermediate',2),(284,'2024-05-08','14:30:00',1,3,'Advanced',7),(285,'2024-05-09','06:30:00',1,4,'Beginner',3),(286,'2024-05-09','08:00:00',1,4,'Intermediate',5),(287,'2024-05-09','09:30:00',1,4,'Advanced',1),(288,'2024-05-09','11:00:00',1,5,'Beginner',2),(289,'2024-05-09','12:30:00',1,5,'Intermediate',6),(290,'2024-05-09','14:00:00',1,5,'Advanced',2),(291,'2024-05-10','07:00:00',1,6,'Beginner',6),(292,'2024-05-10','08:30:00',1,6,'Intermediate',5),(293,'2024-05-10','10:00:00',1,6,'Advanced',6),(294,'2024-05-10','11:30:00',1,2,'Beginner',4),(295,'2024-05-10','13:00:00',1,2,'Intermediate',7),(296,'2024-05-10','14:30:00',1,2,'Advanced',1),(297,'2024-05-11','09:00:00',1,3,'Beginner',3),(300,'2024-05-11','13:30:00',1,4,'Beginner',4),(301,'2024-05-11','15:00:00',1,4,'Intermediate',6),(302,'2024-05-11','16:30:00',1,4,'Advanced',4),(303,'2024-05-12','08:00:00',1,5,'Beginner',2),(304,'2024-05-12','09:30:00',1,5,'Intermediate',7),(305,'2024-05-12','11:00:00',1,5,'Advanced',5),(306,'2024-05-12','12:30:00',1,6,'Beginner',1),(307,'2024-05-12','14:00:00',1,6,'Intermediate',3),(308,'2024-05-12','15:30:00',1,6,'Advanced',1),(309,'2024-05-06','08:00:00',2,7,'Beginner',4),(310,'2024-05-06','09:30:00',2,7,'Intermediate',5),(311,'2024-05-06','11:00:00',2,7,'Advanced',2),(312,'2024-05-06','12:30:00',2,8,'Beginner',6),(313,'2024-05-06','14:00:00',2,8,'Intermediate',4),(314,'2024-05-06','15:30:00',2,8,'Advanced',2),(320,'2024-05-07','11:00:00',2,11,'Beginner',5),(321,'2024-05-07','12:30:00',2,11,'Intermediate',3),(322,'2024-05-07','14:00:00',2,11,'Advanced',6),(323,'2024-05-08','07:00:00',2,7,'Beginner',7),(324,'2024-05-08','08:30:00',2,7,'Intermediate',3),(325,'2024-05-08','10:00:00',2,7,'Advanced',2),(326,'2024-05-08','11:30:00',2,8,'Beginner',3),(327,'2024-05-08','13:00:00',2,8,'Intermediate',5),(328,'2024-05-08','14:30:00',2,8,'Advanced',2),(329,'2024-05-09','06:30:00',2,9,'Beginner',4),(330,'2024-05-09','08:00:00',2,9,'Intermediate',6),(331,'2024-05-09','09:30:00',2,9,'Advanced',7),(332,'2024-05-09','11:00:00',2,10,'Beginner',3),(333,'2024-05-09','12:30:00',2,10,'Intermediate',4),(334,'2024-05-09','14:00:00',2,10,'Advanced',6),(335,'2024-05-10','07:00:00',2,11,'Beginner',4),(336,'2024-05-10','08:30:00',2,11,'Intermediate',7),(337,'2024-05-10','10:00:00',2,11,'Advanced',2),(338,'2024-05-10','11:30:00',2,7,'Beginner',4),(339,'2024-05-10','13:00:00',2,7,'Intermediate',5),(340,'2024-05-10','14:30:00',2,7,'Advanced',2),(341,'2024-05-11','09:00:00',2,8,'Beginner',5),(342,'2024-05-11','10:30:00',2,8,'Intermediate',3),(343,'2024-05-11','12:00:00',2,8,'Advanced',5),(347,'2024-05-12','08:00:00',2,10,'Beginner',6),(348,'2024-05-12','09:30:00',2,10,'Intermediate',3),(349,'2024-05-12','11:00:00',2,10,'Advanced',5),(350,'2024-05-12','12:30:00',2,11,'Beginner',7),(351,'2024-05-12','14:00:00',2,11,'Intermediate',3),(352,'2024-05-12','15:30:00',2,11,'Advanced',4),(353,'2024-05-13','08:00:00',1,2,'Beginner',5),(354,'2024-05-13','09:30:00',1,2,'Intermediate',3),(355,'2024-05-13','11:00:00',1,2,'Advanced',2),(359,'2024-05-13','17:00:00',1,6,'Beginner',6),(360,'2024-05-13','18:30:00',1,4,'Intermediate',5),(366,'2024-05-14','14:00:00',1,6,'Advanced',4),(368,'2024-05-15','08:30:00',1,2,'Intermediate',3),(369,'2024-05-15','10:00:00',1,2,'Advanced',1),(370,'2024-05-15','11:30:00',1,3,'Beginner',6),(375,'2024-05-16','09:30:00',1,4,'Advanced',7),(376,'2024-05-16','11:00:00',1,5,'Advanced',3),(379,'2024-05-17','07:00:00',1,6,'Beginner',4),(380,'2024-05-17','08:30:00',1,6,'Intermediate',5),(381,'2024-05-17','10:00:00',1,6,'Advanced',3),(382,'2024-05-17','11:30:00',1,2,'Beginner',5),(389,'2024-05-18','15:00:00',1,4,'Intermediate',1),(390,'2024-05-18','16:30:00',1,4,'Advanced',2),(391,'2024-05-19','08:00:00',1,5,'Beginner',6),(413,'2024-05-22','13:00:00',1,3,'Intermediate',5),(414,'2024-05-22','14:30:00',1,3,'Advanced',4),(415,'2024-05-23','06:30:00',1,4,'Beginner',2),(416,'2024-05-23','08:00:00',1,4,'Intermediate',2),(417,'2024-05-23','09:30:00',1,4,'Advanced',5),(421,'2024-05-24','07:00:00',1,6,'Beginner',6),(422,'2024-05-24','08:30:00',1,6,'Intermediate',3),(423,'2024-05-24','10:00:00',1,6,'Advanced',7),(424,'2024-05-24','11:30:00',1,2,'Beginner',3),(426,'2024-05-24','14:30:00',1,2,'Advanced',6),(488,'2024-05-13','18:30:00',2,13,'Intermediate',5),(491,'2024-05-14','09:30:00',2,5,'Advanced',2),(492,'2024-05-14','11:00:00',2,6,'Beginner',4),(493,'2024-05-14','12:30:00',2,6,'Intermediate',3),(495,'2024-05-15','07:00:00',2,2,'Beginner',7),(496,'2024-05-15','16:30:00',1,8,'Intermediate',6),(497,'2024-05-15','10:00:00',1,8,'Advanced',7),(498,'2024-05-15','11:30:00',2,13,'Beginner',6),(499,'2024-05-15','13:00:00',2,3,'Intermediate',2),(500,'2024-05-15','14:30:00',2,3,'Advanced',5),(510,'2024-05-17','11:30:00',2,28,'Beginner',1),(511,'2024-05-17','13:00:00',2,2,'Intermediate',2),(512,'2024-05-17','14:30:00',2,2,'Advanced',3),(515,'2024-05-18','12:00:00',2,3,'Advanced',1),(516,'2024-05-18','13:30:00',2,4,'Beginner',2),(517,'2024-05-18','15:00:00',2,14,'Intermediate',5),(518,'2024-05-18','16:30:00',2,14,'Advanced',3),(537,'2024-05-22','07:00:00',2,2,'Beginner',7),(538,'2024-05-22','08:30:00',2,2,'Intermediate',3),(539,'2024-05-22','10:00:00',2,2,'Advanced',5),(540,'2024-05-22','11:30:00',2,3,'Beginner',3),(543,'2024-05-23','06:30:00',2,14,'Beginner',2),(544,'2024-05-23','14:00:00',2,4,'Intermediate',6),(545,'2024-05-23','09:30:00',2,14,'Advanced',7),(548,'2024-05-23','14:00:00',2,5,'Advanced',3),(551,'2024-05-24','10:00:00',2,16,'Advanced',6),(552,'2024-05-24','11:30:00',2,19,'Beginner',4),(553,'2024-05-24','13:00:00',2,2,'Intermediate',5),(612,'2024-07-01','20:00:00',1,2,'Advanced',1),(614,'2024-07-02','20:00:00',1,2,'Advanced',2),(616,'2024-07-01','18:00:00',1,2,'Intermediate',5),(618,'2024-05-03','13:00:00',2,28,'Beginner',6),(620,'2024-05-09','13:00:00',2,28,'Beginner',3),(621,'2024-05-07','13:00:00',2,28,'Beginner',4),(624,'2024-05-11','13:00:00',2,28,'Beginner',7),(625,'2024-05-03','13:30:00',1,8,'Advanced',4),(626,'2024-05-03','16:00:00',2,28,'Beginner',6),(627,'2024-05-07','16:00:00',2,28,'Beginner',3),(628,'2024-05-07','13:30:00',1,8,'Advanced',7),(629,'2024-05-09','16:00:00',2,28,'Beginner',2),(630,'2024-05-09','13:30:00',1,8,'Advanced',3),(631,'2024-05-11','19:00:00',2,28,'Beginner',1),(632,'2024-05-11','13:30:00',1,8,'Advanced',4),(633,'2024-05-03','17:00:00',2,28,'Beginner',1),(635,'2024-05-07','17:00:00',2,28,'Beginner',5),(637,'2024-05-11','17:00:00',2,28,'Beginner',6),(638,'2024-05-09','17:00:00',2,28,'Beginner',3),(641,'2024-05-23','13:30:00',1,8,'Advanced',7),(642,'2024-05-23','17:00:00',2,28,'Beginner',4),(643,'2024-05-27','17:00:00',2,28,'Beginner',7),(644,'2024-05-27','13:30:00',1,8,'Advanced',3),(645,'2024-05-29','13:30:00',1,8,'Advanced',2),(646,'2024-05-29','17:00:00',2,28,'Beginner',5),(647,'2024-05-21','17:00:00',2,28,'Beginner',4),(648,'2024-05-21','13:30:00',1,8,'Advanced',1),(657,'2024-05-23','15:00:00',2,15,'Beginner',6),(658,'2024-05-23','14:00:00',1,3,'Advanced',2),(659,'2024-05-27','15:00:00',2,15,'Beginner',7),(660,'2024-05-27','14:00:00',1,3,'Advanced',4),(661,'2024-05-29','15:00:00',2,15,'Beginner',3),(662,'2024-05-29','14:00:00',1,3,'Advanced',4),(663,'2024-05-21','14:00:00',1,3,'Advanced',6),(664,'2024-05-21','15:00:00',2,15,'Beginner',2),(665,'2024-05-23','10:00:00',2,5,'Beginner',4),(666,'2024-05-23','10:00:00',1,7,'Advanced',7),(667,'2024-05-27','10:00:00',2,5,'Beginner',3),(668,'2024-05-27','10:00:00',1,7,'Advanced',5),(669,'2024-05-29','10:00:00',2,5,'Beginner',6),(670,'2024-05-29','10:00:00',1,7,'Advanced',3),(671,'2024-05-21','10:00:00',2,5,'Beginner',1),(672,'2024-05-21','10:00:00',1,7,'Advanced',5),(673,'2024-05-23','10:00:00',2,9,'Beginner',7),(674,'2024-05-23','10:00:00',1,19,'Advanced',3),(675,'2024-05-27','10:00:00',2,9,'Beginner',6),(676,'2024-05-27','10:00:00',1,19,'Advanced',2),(677,'2024-05-29','10:00:00',2,9,'Beginner',1),(678,'2024-05-29','10:00:00',1,19,'Advanced',5),(679,'2024-05-21','10:00:00',2,9,'Beginner',7),(680,'2024-05-21','10:00:00',1,19,'Advanced',5),(681,'2024-05-13','10:00:00',1,21,'Advanced',6),(682,'2024-05-13','10:00:00',2,12,'Beginner',7),(683,'2024-05-14','10:00:00',1,21,'Advanced',4),(684,'2024-05-14','10:00:00',2,12,'Beginner',2),(685,'2024-05-04','10:00:00',2,12,'Beginner',6),(686,'2024-05-04','10:00:00',1,21,'Advanced',2),(687,'2024-05-06','10:00:00',2,12,'Beginner',5),(688,'2024-05-06','10:00:00',1,21,'Advanced',4),(689,'2024-05-13','10:00:00',2,24,'Beginner',3);
/*!40000 ALTER TABLE `classes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `location`
--

DROP TABLE IF EXISTS `location`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `location` (
  `location_id` int NOT NULL AUTO_INCREMENT,
  `location_name` varchar(80) NOT NULL,
  PRIMARY KEY (`location_id`),
  UNIQUE KEY `location_id_UNIQUE` (`location_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `location`
--

LOCK TABLES `location` WRITE;
/*!40000 ALTER TABLE `location` DISABLE KEYS */;
INSERT INTO `location` VALUES (1,'Belmont'),(2,'Ascot');
/*!40000 ALTER TABLE `location` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `user_email` varchar(150) NOT NULL,
  `user_password` varchar(150) NOT NULL,
  `user_role` varchar(50) NOT NULL,
  `user_phone` varchar(14) NOT NULL,
  `user_firstname` varchar(100) NOT NULL,
  `user_lastname` varchar(120) NOT NULL,
  `user_address` varchar(500) NOT NULL,
  `authentication_key` varchar(150) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `user_id_UNIQUE` (`user_id`),
  UNIQUE KEY `authentication_key_UNIQUE` (`authentication_key`)
) ENGINE=InnoDB AUTO_INCREMENT=40 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'debbie@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','manager','0480800800','Debbie','Hutch','Carina',NULL),(2,'frank@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0487800800','Frank','Moore','Belmont',NULL),(3,'aiden@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0414000014','Aiden','Thomas','Ascot',NULL),(4,'alex@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','1234567890','Alex','Smith','Belmont','f7c1b759-6d6c-483b-a017-84fab3b54857'),(5,'jamie@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','1234567891','Jamie','Brown','Ascot',NULL),(6,'taylor@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','1234567892','Taylor','Johnson','Carina',NULL),(7,'morgan@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','1234567893','Morgan','Davis','Enoggera',NULL),(8,'jordan@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','member','1234567894','Jordan','Garcia','Carina',NULL),(9,'emma@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','member','0401000001','Emma','Johnson','Belmont',NULL),(10,'liam@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0402000002','Liam','Williams','Ascot',NULL),(11,'olivia@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0403000003','Olivia','Brown','Carina',NULL),(12,'noah@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0404000004','Noah','Jones','Enoggera',NULL),(13,'ava@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0405000005','Ava','Garcia','Belmont',NULL),(14,'logan@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0406000006','Logan','Miller','Ascot',NULL),(15,'sophia@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0407000007','Sophia','Davis','Carina',NULL),(16,'mason@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0408000008','Mason','Martinez','Enoggera',NULL),(17,'isabella@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0409000009','Isabella','Rodriguez','Belmont',NULL),(18,'lucas@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0410000010','Lucas','Hernandez','Ascot',NULL),(19,'mia@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0411000011','Mia','Moore','Carina',NULL),(20,'ethan@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0412000012','Ethan','Taylor','Enoggera',NULL),(21,'amelia@hsg.com.au','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0413000013','Amelia','Anderson','Belmont',NULL),(23,'jessy@example.com','$2a$10$/BOFGjUQeWSYCqfW7xb.vu0tEUpajs6Z2uhfL0hBlqzxgSlzQTNwO','member','0408080808','Jessica','Anstey','10 Something Street',NULL),(24,'louisa@example.com','$2a$10$diwMS4PAIylI8dBtg7gu7e.Y/1a9AMoJROJ3JhTK/NyVsO4evYeXm','member','0480808800','Louisa','Lorenzo','4 Something Place',NULL),(25,'jasper@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','member','0400000066','Jasper','Riedel-Rutherford','0 Not Sure Street',NULL),(28,'april@example.com','$2a$10$x3YonJck5X1MU1oF1JZ7A.D77zaT2YXiJ7VmF4i6j522PInkD0Lbq','trainer','0408008014','April','Parker','11 Something Street',NULL),(38,'peter@example.com','$2a$10$xttc.TCPwc3soTnjnRZcy.4QWob7GrHjLEeD1VX3WYlPA6cHZPmoK','member','0408008008','Peter','Parker','10 Something Street',NULL),(39,'polly@example.com','$2a$10$SpZkGoKFRoHIss4CUBPNp.C5MZFw26Y2Nrj9qOiGk8GwkOYmzOH6.','member','0408008018','Polly','Parker','11 Something Street',NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-05-03 23:40:12
