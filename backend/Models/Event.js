import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({

      title :{
        type:String,
        required:true
      },

      content : {
        type:String,
        required:true
      },

      date : {
        type : String,
        required:true,
      },

      time : {
        type :String,
        required:true
      },

      venue : {
        type : String,
        required:true
      },

      organizer : {

        type:String,
        required:true
      },

      registerLink:{
        type:String,
        required:true
      },

      image:{
        type:String
      },
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
}

},{timestamps:true})

const Event = mongoose.model('Event' , eventSchema)

export default Event