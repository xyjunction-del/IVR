const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      required: true,
    },
    citizenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        'water_supply',
        'garbage_disposal',
        'streetlight',
        'road_repair',
        'sewage',
        'drainage',
        'electricity',
        'public_property',
        'health_sanitation',
        'other'
      ],
      required: true,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
    },
    description: {
      text: {
        type: String,
        required: true,
      },
      voiceRecordingUrl: String,
      language: {
        type: String,
        default: 'en',
      },
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: '2dsphere',
      },
      address: String,
      city: String,
      state: String,
      pincode: String,
      landmark: String,
    },
    media: [
      {
        type: {
          type: String,
          enum: ['image', 'video'],
        },
        url: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    status: {
      type: String,
      enum: [
        'submitted',
        'acknowledged',
        'assigned',
        'in_progress',
        'resolved',
        'closed',
        'rejected'
      ],
      default: 'submitted',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    department: {
      type: String,
      enum: [
        'water_department',
        'sanitation',
        'public_works',
        'electricity_board',
        'health_department',
        'municipal_corporation',
        'other'
      ],
    },
    timeline: [
      {
        status: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
        updatedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        remarks: String,
      },
    ],
    resolution: {
      resolvedAt: Date,
      resolvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      remarks: String,
      resolutionImages: [String],
    },
    feedback: {
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      comments: String,
      submittedAt: Date,
    },
    source: {
      type: String,
      enum: ['ivr', 'mobile_app', 'web', 'sms'],
      required: true,
    },
    blockchainHash: String, // For transparency
    isPublic: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Generate complaint ID
complaintSchema.pre('save', async function (next) {
  if (!this.complaintId) {
    const count = await mongoose.model('Complaint').countDocuments();
    this.complaintId = `CS${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

// Update timeline on status change
complaintSchema.pre('save', function (next) {
  if (this.isModified('status')) {
    this.timeline.push({
      status: this.status,
      timestamp: new Date(),
    });
  }
  next();
});

module.exports = mongoose.model('Complaint', complaintSchema);
