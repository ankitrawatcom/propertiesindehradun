import { defineCollection, z } from 'astro:content';

const propertyCategoryEnum = z.enum([
  'plot',
  'residential-land',
  'flat',
  'apartment',
  'independent-house',
  'duplex',
  'villa',
  'luxury-home',
  'vacation-home',
  'holiday-home',
]);

const propertyStatusEnum = z.enum([
  'draft',
  'pending_review',
  'verification_pending',
  'approved',
  'published',
  'rejected',
  'suspended',
  'under_offer',
  'sold',
  'rented',
  'withdrawn',
  'archived',
]);

const sourceTypeEnum = z.enum([
  'business_owned',
  'directly_represented',
  'owner_listed',
  'builder_project',
  'agent_listed',
]);

const translationBlockSchema = z.object({
  status: z.enum(['approved', 'draft']),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase ASCII hyphenated'),
  title: z.string().min(10).max(180),
  summary: z.string().min(20).max(320),
  description: z.string().min(30),
  highlights: z.array(z.string().min(3)).min(1).max(8),
  pricing_context: z.string().optional(),
  investment_considerations: z.array(z.string().min(5)).default([]),
  buyer_faqs: z
    .array(
      z.object({
        question: z.string().min(8),
        answer: z.string().min(15),
      })
    )
    .default([]),
  seo_title: z.string().max(160).optional(),
  seo_description: z.string().max(320).optional(),
});

const verificationTierEnum = z.enum([
  'seller_provided',
  'owner_verified',
  'independently_documented',
  'not_yet_verified',
]);

const areaMeasurementSchema = z.object({
  value: z.number().positive(),
  unit: z.enum(['sqft', 'sqyd', 'sqm', 'acre', 'bigha', 'biswa', 'nali']),
  is_approximate: z.boolean().default(false),
  conversion_note: z.string().optional(),
});

const createMediaImageSchema = <T extends z.ZodTypeAny>(srcType: T) =>
  z.object({
    src: srcType,
    is_primary: z.boolean().default(false),
    sort_order: z.number().int().positive().optional(),
    original_filename: z.string().optional(),
    caption: z
      .object({
        en: z.string().optional(),
        hi: z.string().optional(),
        hinglish: z.string().optional(),
      })
      .optional(),
    alt: z.object({
      en: z.string().min(8),
      hi: z.string().min(8).optional(),
      hinglish: z.string().min(8).optional(),
    }),
  });

const createMediaVideoSchema = <T extends z.ZodTypeAny>(posterType: T) =>
  z.object({
    title: z.object({
      en: z.string().min(3),
      hi: z.string().optional(),
      hinglish: z.string().optional(),
    }),
    sort_order: z.number().int().positive().default(1),
    original_filename: z.string().optional(),
    archive_ref: z.string().optional(),
    poster_image: posterType.optional(),
    playback_url: z.string().url().optional(),
    description: z
      .object({
        en: z.string().optional(),
        hi: z.string().optional(),
        hinglish: z.string().optional(),
      })
      .optional(),
    upload_date: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
    duration_sec: z.number().int().positive().optional(),
    verification_status: verificationTierEnum.default('seller_provided'),
  });

const PUBLIC_LIFECYCLE_STATUSES = new Set([
  'published',
  'under_offer',
  'sold',
  'rented',
]);

const properties = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z
      .object({
        id: z.string().regex(/^PID-DDN-[0-9]{6}$/, 'ID must match PID-DDN-xxxxxx'),
        is_synthetic_demo: z.boolean().default(false),
        transaction_type: z.enum(['sale', 'rent']),
        category: propertyCategoryEnum,
        tags: z
          .array(
            z.enum([
              'luxury',
              'vacation-home',
              'gated-society',
              'mountain-view',
              'corner-plot',
            ])
          )
          .default([]),
        status: propertyStatusEnum,
        keep_indexed: z.boolean().default(true),
        date_posted: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
        updated_at: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
        search_intents: z.array(z.string().min(3)).default([]),
        source_type: sourceTypeEnum,
        attribution: z.object({
          entity_name: z.string().min(2).max(160),
          authorization_confirmed: z.boolean(),
          authorization_type: z.enum([
            'direct_ownership',
            'exclusive_mandate',
            'non_exclusive_mandate',
            'owner_consent',
            'builder_mandate',
          ]),
        }),
        pricing: z.object({
          asking_price_inr: z.number().int().positive().optional(),
          rent_monthly_inr: z.number().int().positive().optional(),
          price_type: z
            .enum([
              'total_price',
              'per_sqyd',
              'per_sqft',
              'per_bigha',
              'per_acre',
              'monthly_rent',
              'on_request',
            ])
            .optional(),
          security_deposit_inr: z.number().int().nonnegative().optional(),
          negotiable: z.boolean().default(false),
        }),
        location: z.object({
          locality_slug: z.string().min(2).optional(),
          sub_locality: z.string().optional(),
          nearest_landmark: z.string().optional(),
          nearby_localities: z.array(z.string().min(2)).default([]),
          unverified_locality_note: z.string().optional(),
          city: z.string().default('Dehradun'),
          district: z.string().default('Dehradun'),
          state: z.string().default('Uttarakhand'),
          postal_code: z.string().regex(/^[0-9]{6}$/).optional(),
          coordinates: z
            .object({
              lat: z.number().min(-90).max(90),
              lng: z.number().min(-180).max(180),
              dms: z.string().optional(),
              google_maps_url: z.string().url().optional(),
              precision: z.enum([
                'seller_submitted_pin',
                'owner_verified_pin',
                'locality_centroid',
                'corridor_approx',
                'street_approx',
              ]),
            })
            .optional(),
          approx_coordinates: z
            .object({
              lat: z.number(),
              lng: z.number(),
              precision: z.enum([
                'locality_centroid',
                'corridor_approx',
                'street_approx',
              ]),
            })
            .optional(),
        }),
        measurements: z.object({
          plot_area: areaMeasurementSchema.optional(),
          carpet_area: z
            .object({
              value: z.number().positive(),
              unit: z.enum(['sqft', 'sqyd', 'sqm']),
            })
            .optional(),
          builtup_area: z
            .object({
              value: z.number().positive(),
              unit: z.enum(['sqft', 'sqyd', 'sqm']),
            })
            .optional(),
          converted_area: z
            .object({
              value: z.number().positive(),
              unit: z.enum(['sqft', 'sqyd', 'sqm', 'acre']),
              conversion_basis: z.string().min(5),
              is_approximate: z.boolean().default(true),
            })
            .optional(),
          comparable_sqft_estimate: z.number().positive().optional(),
        }),
        specs: z.object({
          bedrooms: z.number().int().min(0).max(20).optional(),
          bathrooms: z.number().int().min(0).max(20).optional(),
          balconies: z.number().int().min(0).max(20).optional(),
          furnishing: z
            .enum([
              'unfurnished',
              'semi_furnished',
              'fully_furnished',
              'not_applicable',
            ])
            .default('not_applicable'),
          parking: z
            .object({
              spaces: z.number().int().min(0).max(20),
              type: z.enum(['none', 'open', 'covered', 'stilt', 'garage']),
            })
            .default({ spaces: 0, type: 'none' }),
          facing: z
            .enum([
              'north',
              'south',
              'east',
              'west',
              'north_east',
              'north_west',
              'south_east',
              'south_west',
              'unknown',
            ])
            .default('unknown'),
          road_width_ft: z.number().positive().optional(),
          construction_status: z
            .enum([
              'ready_to_move',
              'under_construction',
              'new_launch',
              'resale',
              'open_plot',
            ])
            .default('open_plot'),
          possession_status: z
            .enum([
              'immediate',
              'within_3_months',
              'within_6_months',
              'within_1_year',
              'over_1_year',
              'custom',
            ])
            .default('custom'),
          amenities: z.array(z.string()).default([]),
        }),
        road_access: z
          .object({
            width_ft: z.number().positive().optional(),
            surface: z
              .enum(['paved', 'concrete', 'kaccha', 'unverified'])
              .default('unverified'),
            access_type: z
              .enum(['public_road', 'private_approach', 'unverified'])
              .default('unverified'),
            verification_status: verificationTierEnum.default('not_yet_verified'),
            notes: z.string().optional(),
          })
          .optional(),
        characteristics: z
          .object({
            topography: z.string().optional(),
            frontage_ft: z.number().positive().optional(),
            boundary_status: z
              .enum([
                'fenced',
                'walled',
                'demarcated',
                'open_unmarked',
                'unverified',
              ])
              .default('unverified'),
            surrounding_context: z.string().optional(),
            notes: z.string().optional(),
          })
          .optional(),
        utilities: z
          .object({
            electricity: z
              .enum(['available', 'nearby_line', 'not_available', 'unverified'])
              .default('unverified'),
            water: z
              .enum([
                'municipal',
                'borewell',
                'natural_source',
                'not_available',
                'unverified',
              ])
              .default('unverified'),
            verification_status: verificationTierEnum.default('not_yet_verified'),
            notes: z.string().optional(),
          })
          .optional(),
        ownership_docs: z
          .object({
            ownership_type: z
              .enum([
                'freehold',
                'leasehold',
                'power_of_attorney',
                'joint_ownership',
                'unverified',
              ])
              .default('unverified'),
            available_documents: z.array(z.string()).default([]),
            title_verification_status:
              verificationTierEnum.default('not_yet_verified'),
            notes: z.string().optional(),
          })
          .optional(),
        permitted_uses: z
          .array(
            z.object({
              use: z.string().min(3),
              status: verificationTierEnum,
              basis_note: z.string().optional(),
            })
          )
          .default([]),
        fact_provenance: z
          .object({
            seller_provided: z.array(z.string()).default([]),
            owner_verified: z.array(z.string()).default([]),
            independently_documented: z.array(z.string()).default([]),
            pending_verification: z.array(z.string()).default([]),
          })
          .optional(),
        regulatory: z.object({
          ukrera_status: z.enum([
            'registered',
            'exempt_under_threshold',
            'not_applicable',
            'unverified',
          ]),
          ukrera_reg_no: z.string().optional(),
          mdda_status: z.enum([
            'approved_verified',
            'outside_mdda_limits',
            'unverified',
            'not_applicable',
          ]),
          mdda_permit_no: z.string().optional(),
          land_use_status: z.enum([
            'residential_sanctioned',
            'sec_143_converted',
            'agricultural_restricted',
            'mixed_use',
            'unknown',
          ]),
        }),
        verification: z.object({
          is_verified: z.boolean().default(false),
          last_verified_at: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).optional(),
          verified_scopes: z
            .array(
              z.enum([
                'ownership_reviewed',
                'authorization_reviewed',
                'mdda_checked',
                'ukrera_checked',
                'site_visited',
              ])
            )
            .default([]),
          public_note: z.string().optional(),
        }),
        media: z.object({
          images: z.array(createMediaImageSchema(image())).default([]),
          videos: z.array(createMediaVideoSchema(image())).default([]),
          staged_images: z.array(createMediaImageSchema(z.string())).default([]),
          staged_videos: z.array(createMediaVideoSchema(z.string())).default([]),
          raw_archives: z
            .array(
              z.object({
                archive_label: z.string().min(2),
                archive_type: z
                  .enum(['owner_zip', 'site_visit_batch', 'other'])
                  .default('owner_zip'),
                media_contents: z.enum([
                  'photos_and_videos',
                  'photos_only',
                  'videos_only',
                ]),
                intake_status: z
                  .enum([
                    'pending_extraction',
                    'curated',
                    'archived_offline',
                  ])
                  .default('pending_extraction'),
                vault_note: z.string().optional(),
              })
            )
            .default([]),
          video_url: z.string().url().optional(),
        }),
        enquiry: z.object({
          contact_channel_key: z.string().default('primary_sales_desk'),
          whatsapp_prefill_override: z.string().optional(),
        }),
        translations: z.object({
          en: translationBlockSchema.optional(),
          hi: translationBlockSchema.optional(),
          hinglish: translationBlockSchema.optional(),
        }),
      })
      .superRefine((data, ctx) => {
        if (data.transaction_type === 'sale' && !data.pricing.asking_price_inr) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Sale listings require pricing.asking_price_inr',
            path: ['pricing', 'asking_price_inr'],
          });
        }
        if (data.transaction_type === 'rent' && !data.pricing.rent_monthly_inr) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Rental listings require pricing.rent_monthly_inr',
            path: ['pricing', 'rent_monthly_inr'],
          });
        }
        if (
          !data.measurements.plot_area &&
          !data.measurements.carpet_area &&
          !data.measurements.builtup_area
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'At least one area measurement (plot, carpet, or builtup) is required',
            path: ['measurements'],
          });
        }
        if (
          data.measurements.plot_area &&
          (data.measurements.plot_area.unit === 'bigha' ||
            data.measurements.plot_area.unit === 'biswa' ||
            data.measurements.plot_area.unit === 'nali') &&
          !data.measurements.plot_area.is_approximate
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message:
              'Regional bigha/biswa/nali measurements must set is_approximate: true',
            path: ['measurements', 'plot_area', 'is_approximate'],
          });
        }
        if (
          data.measurements.plot_area &&
          (data.measurements.plot_area.unit === 'bigha' ||
            data.measurements.plot_area.unit === 'biswa' ||
            data.measurements.plot_area.unit === 'nali') &&
          data.measurements.comparable_sqft_estimate !== undefined &&
          !data.measurements.converted_area &&
          !data.measurements.plot_area.conversion_note
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message:
              'Regional area conversions require explicit converted_area.conversion_basis or conversion_note',
            path: ['measurements', 'comparable_sqft_estimate'],
          });
        }
        if (PUBLIC_LIFECYCLE_STATUSES.has(data.status)) {
          if (!data.location.locality_slug) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message:
                'Public listings (published/under_offer/sold/rented) require a confirmed location.locality_slug',
              path: ['location', 'locality_slug'],
            });
          }
          if (data.media.images.length === 0) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message:
                'Public listings require at least one curated image in media.images',
              path: ['media', 'images'],
            });
          }
        }
        if (data.regulatory.ukrera_status === 'registered' && !data.regulatory.ukrera_reg_no) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'ukrera_reg_no is required when ukrera_status is registered',
            path: ['regulatory', 'ukrera_reg_no'],
          });
        }
        if (data.verification.is_verified && !data.verification.last_verified_at) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Verified listings require verification.last_verified_at',
            path: ['verification', 'last_verified_at'],
          });
        }
        if (
          data.verification.is_verified &&
          data.verification.verified_scopes.length === 0
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Verified listings require at least one scope in verified_scopes',
            path: ['verification', 'verified_scopes'],
          });
        }
        if (
          !data.translations.en &&
          !data.translations.hi &&
          !data.translations.hinglish
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'At least one language block in translations is required',
            path: ['translations'],
          });
        }
      }),
});

const localities = defineCollection({
  type: 'content',
  schema: z.object({
    slug_key: z.string().min(2),
    locale: z.enum(['en', 'hi', 'hinglish']),
    name: z.string().min(2),
    zone_classification: z.enum([
      'dehradun_municipal',
      'mdda_planning_area',
      'dehradun_district_outer',
      'nearby_corridor',
    ]),
    wave: z.number().int().min(1).max(3),
    min_listings_to_index: z.number().int().min(0).default(3),
    allow_guide_index: z.boolean().default(false),
    postal_code: z.string().optional(),
    summary: z.string().min(30).max(340),
    seo_title: z.string().min(10).max(160),
    seo_description: z.string().min(30).max(320),
    property_mix: z.string(),
    connectivity: z.string(),
    regulatory_note: z.string(),
    published_at: z.string(),
    updated_at: z.string(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    guide_key: z.string().min(2),
    locale: z.enum(['en', 'hi', 'hinglish']),
    guide_type: z.enum(['buyer', 'seller', 'rental', 'documentation', 'market']),
    title: z.string().min(10).max(180),
    summary: z.string().min(30).max(340),
    seo_title: z.string().min(10).max(160),
    seo_description: z.string().min(30).max(320),
    author: z.string().min(2),
    published_at: z.string(),
    updated_at: z.string(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = {
  properties,
  localities,
  guides,
};
